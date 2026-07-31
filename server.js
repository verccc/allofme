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

const DB_FILE = path.join(__dirname, 'db.json');

// Helper to read DB
function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ pages: [] }, null, 2));
  }
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return { pages: [] };
  }
}

// Helper to write DB
function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Default initial sample page for demo preview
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
  price: 19.90,
  createdAt: new Date().toISOString()
};

// Seed demo page if empty
const db = readDB();
if (!db.pages.find(p => p.id === 'exemplo-amor')) {
  db.pages.push(demoPage);
  writeDB(db);
}

// API Routes

// Create page
app.post('/api/pages', (req, res) => {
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
      price: planPrice || 19.90,
      createdAt: new Date().toISOString()
    };

    const currentDb = readDB();
    currentDb.pages.push(newPage);
    writeDB(currentDb);

    return res.json({
      success: true,
      id,
      checkoutUrl: `/checkout/${id}`,
      surpriseUrl: `/surpresa/${id}`
    });
  } catch (error) {
    console.error('Erro ao criar página:', error);
    return res.status(500).json({ error: 'Erro interno ao salvar página.' });
  }
});

// Get page details
app.get('/api/pages/:id', (req, res) => {
  const currentDb = readDB();
  const page = currentDb.pages.find(p => p.id === req.params.id);
  if (!page) {
    return res.status(404).json({ error: 'Página de surpresa não encontrada.' });
  }
  return res.json(page);
});

// Get page status only
app.get('/api/pages/:id/status', (req, res) => {
  const currentDb = readDB();
  const page = currentDb.pages.find(p => p.id === req.params.id);
  if (!page) {
    return res.status(404).json({ error: 'Página não encontrada' });
  }
  return res.json({ status: page.status, id: page.id });
});

// Generate Pix Payment Info (Mercado Pago dynamic or Standard Pix payload builder)
app.post('/api/checkout/create-pix', async (req, res) => {
  try {
    const { id } = req.body;
    const currentDb = readDB();
    const page = currentDb.pages.find(p => p.id === id);

    if (!page) {
      return res.status(404).json({ error: 'Página não encontrada' });
    }

    const mpToken = process.env.MP_ACCESS_TOKEN;

    // Official Mercado Pago Integration if credentials exist in env
    if (mpToken && mpToken.trim() !== '') {
      try {
        const { MercadoPagoConfig, Payment } = await import('mercadopago');
        const client = new MercadoPagoConfig({ accessToken: mpToken.trim() });
        const payment = new Payment(client);

        const publicDomain = process.env.PUBLIC_URL || 'http://localhost:5000';

        const paymentData = await payment.create({
          body: {
            transaction_amount: Number(page.price || 19.90),
            description: `Página Surpresa AllofMe - ${page.names}`,
            payment_method_id: 'pix',
            payer: {
              email: 'cliente@allofme.com.br',
              first_name: page.names
            },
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
        console.warn('⚠️ Erro ao comunicar com a API do Mercado Pago:', mpErr.message);
      }
    }

    // Fallback: Pix payload builder if token is not set yet
    const fakePixCopyPaste = `00020126580014BR.GOV.BCB.PIX0136allofme-${id}-pix-pagamento5204000053039865405${Number(page.price || 19.90).toFixed(2)}5802BR5914ALLOFME CASAIS6009SAO PAULO62070503***6304D1B8`;
    
    // Generate QR Code image as Base64 Data URL
    const qrCodeImage = await QRCode.toDataURL(fakePixCopyPaste, {
      margin: 2,
      color: {
        dark: '#be123c',
        light: '#ffffff'
      }
    });

    return res.json({
      success: true,
      type: 'simulated_pix',
      isDemoMode: true,
      qrCodeImage,
      copyPasteCode: fakePixCopyPaste,
      amount: page.price || 19.90
    });
  } catch (err) {
    console.error('Erro ao gerar Pix:', err);
    return res.status(500).json({ error: 'Erro ao gerar cobrança Pix.' });
  }
});

// Simulate instant payment approval (Developer Mode)
app.post('/api/checkout/simulate-pay', (req, res) => {
  const { id } = req.body;
  const currentDb = readDB();
  const pageIndex = currentDb.pages.findIndex(p => p.id === id);

  if (pageIndex === -1) {
    return res.status(404).json({ error: 'Página não encontrada' });
  }

  currentDb.pages[pageIndex].status = 'paid';
  currentDb.pages[pageIndex].paidAt = new Date().toISOString();
  writeDB(currentDb);

  return res.json({ success: true, message: 'Pagamento aprovado com sucesso!', surpriseUrl: `/surpresa/${id}` });
});

// Mercado Pago Webhook Notification Handler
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
        const currentDb = readDB();
        const pageIndex = currentDb.pages.findIndex(p => p.id === pageId);
        if (pageIndex !== -1) {
          currentDb.pages[pageIndex].status = 'paid';
          currentDb.pages[pageIndex].paidAt = new Date().toISOString();
          writeDB(currentDb);
          console.log(`✅ Pagamento Mercado Pago APROVADO para a surpresa: ${pageId}`);
        }
      }
    }
    return res.status(200).send('OK');
  } catch (err) {
    console.error('Erro no Webhook Mercado Pago:', err);
    return res.status(500).send('Error');
  }
});

// Serve frontend build static files in production if dist directory exists
const distPath = path.join(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`❤️ Servidor AllofMe rodando na porta ${PORT}`);
    if (process.env.MP_ACCESS_TOKEN) {
      console.log(`💳 Mercado Pago ATIVADO em modo de produção!`);
    } else {
      console.log(`⚠️ Mercado Pago não configurado. Para ativar cobranças reais, defina MP_ACCESS_TOKEN no arquivo .env`);
    }
  });
}

export default app;
