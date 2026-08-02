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
const PLAN_PRICES = [4.90, 7.90];
const DEFAULT_PLAN_PRICE = PLAN_PRICES[0];
const DEV_TEST_MODE = process.env.NODE_ENV !== 'production' && process.env.DEV_TEST_MODE === 'true';

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// ─────────────────────────────────────────────────────────────────────────────
// Storage Strategy:
//  - Production (Vercel + Upstash):  use Redis via @upstash/redis
//  - Local development:              use local db.json file
// ─────────────────────────────────────────────────────────────────────────────

const USE_REDIS = !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);

let redis = null;
if (USE_REDIS) {
  const { Redis } = await import('@upstash/redis');
  redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
  console.log('✅ Usando Upstash Redis como banco de dados.');
} else {
  console.log('📁 Usando db.json local como banco de dados.');
}

const DB_FILE = path.join(__dirname, 'db.json');

function getPlanPrice(value) {
  const price = Number(value);
  return PLAN_PRICES.find((planPrice) => Math.abs(planPrice - price) < 0.001) ?? DEFAULT_PLAN_PRICE;
}

// ── Local (file-based) helpers ────────────────────────────────────────────────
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

// ── Unified DB helpers (Redis or file) ───────────────────────────────────────
const PAGES_KEY = 'allofme:pages';

async function getAllPages() {
  if (USE_REDIS) {
    const data = await redis.get(PAGES_KEY);
    return Array.isArray(data) ? data : [];
  }
  return readLocalDB().pages;
}

async function saveAllPages(pages) {
  if (USE_REDIS) {
    await redis.set(PAGES_KEY, pages);
  } else {
    writeLocalDB({ pages });
  }
}

// ── Seed demo page ────────────────────────────────────────────────────────────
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
  price: DEFAULT_PLAN_PRICE,
  createdAt: new Date().toISOString()
};

// Seed only for local file mode (Redis is seeded on first request if needed)
if (!USE_REDIS) {
  const db = readLocalDB();
  if (!db.pages.find(p => p.id === 'exemplo-amor')) {
    db.pages.push(demoPage);
    writeLocalDB(db);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────────────────────────────────────

// Create page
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
      price: getPlanPrice(planPrice),
      createdAt: new Date().toISOString()
    };

    const pages = await getAllPages();

    // Ensure demo page exists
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

// Get page details
app.get('/api/pages/:id', async (req, res) => {
  try {
    let pages = await getAllPages();
    // Always ensure demo page exists in Redis
    if (!pages.find(p => p.id === 'exemplo-amor')) {
      pages = [demoPage, ...pages];
      await saveAllPages(pages);
    }
    const page = pages.find(p => p.id === req.params.id);
    if (!page) {
      return res.status(404).json({ error: 'Página de surpresa não encontrada.' });
    }
    return res.json(page);
  } catch (err) {
    console.error('Erro ao buscar página:', err);
    return res.status(500).json({ error: 'Erro interno.' });
  }
});

// Get page status only
app.get('/api/pages/:id/status', async (req, res) => {
  try {
    const pages = await getAllPages();
    const page = pages.find(p => p.id === req.params.id);
    if (!page) return res.status(404).json({ error: 'Página não encontrada' });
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
    const page = pages.find(p => p.id === id);

    if (!page) return res.status(404).json({ error: 'Página não encontrada' });

    const mpToken = process.env.MP_ACCESS_TOKEN;

    if (mpToken && mpToken.trim() !== '') {
      try {
        const { MercadoPagoConfig, Payment } = await import('mercadopago');
        const client = new MercadoPagoConfig({ accessToken: mpToken.trim() });
        const payment = new Payment(client);

        const publicDomain = process.env.PUBLIC_URL || 'http://localhost:5000';

        const paymentData = await payment.create({
          body: {
            transaction_amount: Number(page.price || DEFAULT_PLAN_PRICE),
            description: `Página Surpresa AllofMe - ${page.names}`,
            payment_method_id: 'pix',
            payer: { email: 'cliente@allofme.com.br', first_name: page.names },
            external_reference: page.id,
            notification_url: `${publicDomain}/api/webhooks/mercadopago`
          }
        });

        const qrCodeBase64 = paymentData.point_of_interaction.transaction_data.qr_code_base64;
        const copyPaste = paymentData.point_of_interaction.transaction_data.qr_code;

        return res.json({
          success: true,
          type: 'mercadopago_real',
          qrCodeImage: `data:image/png;base64,${qrCodeBase64}`,
          copyPasteCode: copyPaste,
          paymentId: paymentData.id,
          amount: page.price
        });
      } catch (mpErr) {
        console.warn('⚠️ Erro Mercado Pago:', mpErr.message);
      }
    }

    // Fallback simulated Pix
    const fakePixCopyPaste = `00020126580014BR.GOV.BCB.PIX0136allofme-${id}5204000053039865405${Number(page.price || DEFAULT_PLAN_PRICE).toFixed(2)}5802BR5914ALLOFME CASAIS6009SAO PAULO62070503***6304D1B8`;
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
      amount: page.price || DEFAULT_PLAN_PRICE
    });
  } catch (err) {
    console.error('Erro ao gerar Pix:', err);
    return res.status(500).json({ error: 'Erro ao gerar cobrança Pix.' });
  }
});

// Simulate payment (Dev mode)
app.post('/api/checkout/simulate-pay', async (req, res) => {
  if (!DEV_TEST_MODE) {
    return res.status(403).json({ error: 'Simulação disponível apenas no ambiente local de desenvolvimento.' });
  }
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

// Mercado Pago Webhook
app.post('/api/webhooks/mercadopago', async (req, res) => {
  try {
    const { type, data } = req.body;
    const mpToken = process.env.MP_ACCESS_TOKEN;

    if ((type === 'payment' || req.query.topic === 'payment') && (data?.id || req.query.id) && mpToken) {
      const paymentId = data?.id || req.query.id;
      const { MercadoPagoConfig, Payment } = await import('mercadopago');
      const client = new MercadoPagoConfig({ accessToken: mpToken.trim() });
      const payment = new Payment(client);
      const paymentInfo = await payment.get({ id: paymentId });

      if (paymentInfo.status === 'approved' && paymentInfo.external_reference) {
        const pageId = paymentInfo.external_reference;
        const pages = await getAllPages();
        const pageIndex = pages.findIndex(p => p.id === pageId);
        if (pageIndex !== -1) {
          pages[pageIndex].status = 'paid';
          pages[pageIndex].paidAt = new Date().toISOString();
          await saveAllPages(pages);
          console.log(`✅ Pagamento APROVADO: ${pageId}`);
        }
      }
    }
    return res.status(200).send('OK');
  } catch (err) {
    console.error('Erro Webhook:', err);
    return res.status(500).send('Error');
  }
});

// Serve frontend (local only)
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
    if (process.env.MP_ACCESS_TOKEN) {
      console.log(`💳 Mercado Pago ATIVADO!`);
    } else {
      console.log(`⚠️ MP_ACCESS_TOKEN não configurado.`);
    }
  });
}

export default app;
