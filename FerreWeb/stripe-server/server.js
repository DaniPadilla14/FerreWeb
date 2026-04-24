require('dotenv').config();

const express = require('express');
const cors = require('cors');
const Stripe = require('stripe');

const app = express();
const port = process.env.PORT || 4242;
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:4200';
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  throw new Error('Falta STRIPE_SECRET_KEY en stripe-server/.env');
}

const stripe = new Stripe(stripeSecretKey);

app.use(cors({ origin: frontendUrl }));
app.use(express.json());

app.post('/create-checkout-session', async (req, res) => {
  try {
    const items = Array.isArray(req.body.items) ? req.body.items : [];

    if (!items.length) {
      return res.status(400).json({ error: 'El carrito está vacío.' });
    }

    const line_items = items.map((item) => ({
      quantity: Number(item.cantidad) || 1,
      price_data: {
        currency: 'mxn',
        product_data: {
          name: item.nombre || 'Producto',
          description: item.descripcion || 'Sin descripción',
        },
        unit_amount: Math.round(Number(item.precio || 0) * 100),
      },
    }));

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items,
      success_url: `${frontendUrl}/checkout/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${frontendUrl}/checkout/cancelado`,
    });

    return res.json({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return res.status(500).json({ error: 'No se pudo crear la sesión de Stripe.' });
  }
});

app.listen(port, () => {
  console.log(`Stripe server escuchando en http://localhost:${port}`);
});
