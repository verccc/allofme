import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import QRCode from 'qrcode';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// ─────────────────────────────────────────────────────────────────────────────
// Storage Strategy: Redis (Upstash) or Local db.json
// ─────────────────────────────────────────────────────────────────────────────

const USE_REDIS = !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);

let redis = null;
if (USE_REDIS) {
  try {
    const { Redis } = await import('@upstash/redis');
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
    console.log('✅ Usando Upstash Redis como banco de dados.');
  } catch (e) {
    console.error('❌ Erro ao conectar ao Upstash Redis:', e);
  }
} else {
  console.log('📁 Usando db.json local como banco de dados.');
}

const DB_FILE = path.join(__dirname, 'db.json');

function readLocalDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ pages: [] }, null, 2));
  }
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  } catch {
    return { pages: [] };
  }
}

function writeLocalDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

const PAGES_KEY = 'allofme:pages';

async function getAllPages() {
  if (USE_REDIS && redis) {
    const data = await redis.get(PAGES_KEY);
    return Array.isArray(data) ? data : [];
  }
  return readLocalDB().pages;
}

async function saveAllPages(pages) {
  if (USE_REDIS && redis) {
    await redis.set(PAGES_KEY, pages);
  } else {
    writeLocalDB({ pages });
  }
}

// ── Demo Page Seed ─────────────────────────────────────────────────────────────
const demoPage = {
  id: 'exemplo-amor',
  names: 'Gabriel & Sofia',
  startDate: '2022-06-12T20:00',
  theme: 'classic-rose',
  musicUrl: 'https://www.youtube.com/watch?v=450p7goxZqg',
  coverPhoto: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1200',
  photos: [
    'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=800'
  ],
  letterTitle: 'Carta Aberta Para o Meu Amor',
  letterContent: 'Desde o dia em que nos conhecemos, minha vida ganhou cores mais vivas e um sentido que eu nunca imaginei encontrar. Obrigado por fazer parte da minha história e transformar os dias comuns nos melhores momentos da minha vida!',
  timeline: [
    { date: '12/06/2022', title: 'Nosso Primeiro Beijo', description: 'Em uma noite inesquecível sob as estrelas.' },
    { date: '15/12/2022', title: 'Nossa Primeira Viagem', description: 'Viagem para a praia com direito a pôr do sol mágico.' },
    { date: '12/06/2023', title: '1 Ano de Namoro', description: 'Celebrando 365 dias do melhor amor do mundo.' }
  ],
  quiz: [
    { question: 'Onde nos conhecemos?', options: ['Na praia', 'Em uma festa de amigos', 'Na faculdade', 'Online'], correctAnswer: 1 },
    { question: 'Qual a comida favorita do casal?', options: ['Pizza', 'Japonês', 'Hambúrguer', 'Massa'], correctAnswer: 1 }
  ],
  passcode: '',
  status: 'paid',
  price: 2.99,
  createdAt: new Date().toISOString()
};

if (!USE_REDIS) {
  const db = readLocalDB();
  if (!db.pages.find(p => p.id === 'exemplo-amor')) {
    db.pages.push(demoPage);
    writeLocalDB(db);
  }
}

// Helper to check Mercado Pago payment status directly via MP API
async function checkMpPaymentStatus(page) {
  const mpToken = process.env.MP_ACCESS_TOKEN;
  if (!mpToken || !mpToken.trim() || page.status === 'paid') return false;

  try {
    const { MercadoPagoConfig, Payment } = await import('mercadopago');
    const client = new MercadoPagoConfig({ accessToken: mpToken.trim() });
    const payment = new Payment(client);

    // If we saved paymentId, query directly by ID
    if (page.paymentId) {
      const paymentInfo = await payment.get({ id: page.paymentId });
      if (paymentInfo && paymentInfo.status === 'approved') {
        return true;
      }
    }
  } catch (err) {
    console.warn(`Consulta direta MP para ${page.id} falhou:`, err.message);
  }
  return false;
}

// ─────────────────────────────────────────────────────────────────────────────
// API Endpoints
// ─────────────────────────────────────────────────────────────────────────────

// Create Page
app.post('/api/pages', async (req, res) => {
  try {
    const { names, startDate, theme, musicUrl, coverPhoto, photos, letterTitle, letterContent, timeline, quiz, passcode, planPrice } = req.body;

    const randomHash = Math.random().toString(36).substring(2, 9);
    const cleanNames = (names || 'casal').toLowerCase().replace(/[^a-z0-9]/g, '-').substring(0, 15);
    const id = `${cleanNames}-${randomHash}`;

    const newPage = {
      id,
      names: names || 'Casal Apaixonado',
      startDate: startDate || new Date().toISOString(),
      theme: theme || 'classic-rose',
      musicUrl: musicUrl || '',
      coverPhoto: coverPhoto || '',
      photos: photos || [],
      letterTitle: letterTitle || 'Para Você Meu Amor',
      letterContent: letterContent || '',
      timeline: timeline || [],
      quiz: quiz || [],
      passcode: passcode || '',
      status: 'pending_payment',
      price: planPrice ? Number(planPrice) : 2.99,
      createdAt: new Date().toISOString()
    };

    const pages = await getAllPages();
    if (!pages.find(p => p.id === 'exemplo-amor')) {
      pages.unshift(demoPage);
    }
    pages.push(newPage);
    await saveAllPages(pages);

    return res.json({ success: true, id, checkoutUrl: `/checkout/${id}`, surpriseUrl: `/surpresa/${id}` });
  } catch (error) {
    console.error('Erro ao criar página:', error);
    return res.status(500).json({ error: 'Erro interno ao salvar página.' });
  }
});

// Get Page Details
app.get('/api/pages/:id', async (req, res) => {
  try {
    let pages = await getAllPages();
    if (!pages.find(p => p.id === 'exemplo-amor')) {
      pages = [demoPage, ...pages];
      await saveAllPages(pages);
    }
    const pageIndex = pages.findIndex(p => p.id === req.params.id);
    if (pageIndex === -1) {
      return res.status(404).json({ error: 'Página de surpresa não encontrada.' });
    }

    let page = pages[pageIndex];

    // Double-check Mercado Pago API if pending
    if (page.status === 'pending_payment') {
      const isApproved = await checkMpPaymentStatus(page);
      if (isApproved) {
        page.status = 'paid';
        page.paidAt = new Date().toISOString();
        pages[pageIndex] = page;
        await saveAllPages(pages);
      }
    }

    return res.json(page);
  } catch (err) {
    console.error('Erro ao buscar página:', err);
    return res.status(500).json({ error: 'Erro interno.' });
  }
});

// Get Page Status Only (Used by Checkout Page Polling)
app.get('/api/pages/:id/status', async (req, res) => {
  try {
    const pages = await getAllPages();
    const pageIndex = pages.findIndex(p => p.id === req.params.id);
    if (pageIndex === -1) return res.status(404).json({ error: 'Página não encontrada' });

    let page = pages[pageIndex];

    // Double check with Mercado Pago API on polling!
    if (page.status === 'pending_payment') {
      const isApproved = await checkMpPaymentStatus(page);
      if (isApproved) {
        page.status = 'paid';
        page.paidAt = new Date().toISOString();
        pages[pageIndex] = page;
        await saveAllPages(pages);
      }
    }

    return res.json({ status: page.status, id: page.id });
  } catch (err) {
    return res.status(500).json({ error: 'Erro interno.' });
  }
});

// Generate Pix Payment
app.post('/api/checkout/create-pix', async (req, res) => {
  try {
    const { id } = req.body;
    const pages = await getAllPages();
    const pageIndex = pages.findIndex(p => p.id === id);

    if (pageIndex === -1) return res.status(404).json({ error: 'Página não encontrada' });
    const page = pages[pageIndex];

    const mpToken = process.env.MP_ACCESS_TOKEN;

    if (mpToken && mpToken.trim() !== '') {
      try {
        const { MercadoPagoConfig, Payment } = await import('mercadopago');
        const client = new MercadoPagoConfig({ accessToken: mpToken.trim() });
        const payment = new Payment(client);

        // Dynamically compute public domain so webhook URL is always valid!
        const protocol = req.headers['x-forwarded-proto'] || 'https';
        const host = req.headers.host || 'allofmelove.vercel.app';
        const publicDomain = (process.env.PUBLIC_URL && !process.env.PUBLIC_URL.includes('localhost'))
          ? process.env.PUBLIC_URL
          : `${protocol}://${host}`;

        const paymentData = await payment.create({
          body: {
            transaction_amount: Number(page.price || 2.99),
            description: `Página Surpresa AllofMe - ${page.names}`,
            payment_method_id: 'pix',
            payer: { email: 'cliente@allofme.com.br', first_name: page.names },
            external_reference: page.id,
            notification_url: `${publicDomain}/api/webhooks/mercadopago`
          }
        });

        const qrCodeBase64 = paymentData.point_of_interaction.transaction_data.qr_code_base64;
        const copyPaste = paymentData.point_of_interaction.transaction_data.qr_code;
        const paymentId = paymentData.id;

        // Save paymentId to page
        page.paymentId = String(paymentId);
        pages[pageIndex] = page;
        await saveAllPages(pages);

        return res.json({
          success: true,
          type: 'mercadopago_real',
          qrCodeImage: `data:image/png;base64,${qrCodeBase64}`,
          copyPasteCode: copyPaste,
          paymentId: paymentId,
          amount: page.price
        });
      } catch (mpErr) {
        console.warn('⚠️ Erro ao criar Pix Mercado Pago:', mpErr.message);
      }
    }

    // Fallback simulated Pix if MP Token is invalid/missing
    const fakePixCopyPaste = `00020126580014BR.GOV.BCB.PIX0136allofme-${id}5204000053039865405${Number(page.price || 2.99).toFixed(2)}5802BR5914ALLOFME CASAIS6009SAO PAULO62070503***6304D1B8`;
    const qrCodeImage = await QRCode.toDataURL(fakePixCopyPaste, {
      margin: 2,
      color: { dark: '#be123c', light: '#ffffff' }
    });

    return res.json({
      success: true,
      type: 'simulated_pix',
      isDemoMode: true,
      qrCodeImage,
      copyPasteCode: fakePixCopyPaste,
      amount: page.price || 2.99
    });
  } catch (err) {
    console.error('Erro ao gerar Pix:', err);
    return res.status(500).json({ error: 'Erro ao gerar cobrança Pix.' });
  }
});

// Simulate payment (Dev mode)
app.post('/api/checkout/simulate-pay', async (req, res) => {
  try {
    const { id } = req.body;
    const pages = await getAllPages();
    const pageIndex = pages.findIndex(p => p.id === id);
    if (pageIndex === -1) return res.status(404).json({ error: 'Página não encontrada' });

    pages[pageIndex].status = 'paid';
    pages[pageIndex].paidAt = new Date().toISOString();
    await saveAllPages(pages);

    return res.json({ success: true, message: 'Pagamento aprovado!', surpriseUrl: `/surpresa/${id}` });
  } catch (err) {
    return res.status(500).json({ error: 'Erro interno.' });
  }
});

// Robust Mercado Pago Webhook Handler
app.post('/api/webhooks/mercadopago', async (req, res) => {
  try {
    const mpToken = process.env.MP_ACCESS_TOKEN;
    const body = req.body || {};
    const query = req.query || {};

    const paymentId = body.data?.id || body.id || query.id || query['data.id'];
    const type = body.type || body.action || query.type || query.topic;

    console.log(`📩 Webhook MP recebido. Type: ${type}, ID: ${paymentId}`);

    if (paymentId && mpToken) {
      const { MercadoPagoConfig, Payment } = await import('mercadopago');
      const client = new MercadoPagoConfig({ accessToken: mpToken.trim() });
      const payment = new Payment(client);
      const paymentInfo = await payment.get({ id: paymentId });

      if (paymentInfo && paymentInfo.status === 'approved') {
        const externalRef = paymentInfo.external_reference;
        const pages = await getAllPages();
        
        let pageIndex = -1;
        if (externalRef) {
          pageIndex = pages.findIndex(p => p.id === externalRef);
        }
        if (pageIndex === -1) {
          pageIndex = pages.findIndex(p => String(p.paymentId) === String(paymentId));
        }

        if (pageIndex !== -1) {
          pages[pageIndex].status = 'paid';
          pages[pageIndex].paidAt = new Date().toISOString();
          await saveAllPages(pages);
          console.log(`✅ Pagamento APROVADO via Webhook para a surpresa: ${pages[pageIndex].id}`);
        }
      }
    }
    return res.status(200).send('OK');
  } catch (err) {
    console.error('Erro no Webhook:', err);
    return res.status(200).send('OK'); // Return 200 so MP doesn't loop retry endlessly
  }
});

// Serve frontend build (local only)
const distPath = path.join(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.join(distPath, 'index.html'));
    }
  });
}

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`❤️ Servidor AllofMe rodando na porta ${PORT}`);
  });
}

export default app;
