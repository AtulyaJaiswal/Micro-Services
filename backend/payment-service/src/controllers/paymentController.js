const Payment = require('../models/Payment');
const axios = require('axios');

exports.processPayment = async (req, res) => {
  const { orderId, userId, amount } = req.body;
  console.log(res.body);

  if (!orderId || !userId || !amount) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  // Simulate payment logic
  const status = 'SUCCESS'; // or randomize later if needed

  try {
    const payment = new Payment({ orderId, userId, amount, status });
    await payment.save();

    // Notify Order Service (can be gRPC later)
    // await axios.post('http://localhost:5003/order/update-payment', {
    //   orderId,
    //   status,
    // });

    res.status(201).json({ message: 'Payment processed', payment });
  } catch (err) {
    console.error('Payment error:', err.message);
    res.status(500).json({ error: 'Payment failed internally' });
  }
};

exports.getPaymentStatus = async (req, res) => {
  const { orderId } = req.params;
  try {
    const payment = await Payment.findOne({ orderId });
    if (!payment) return res.status(404).json({ error: 'Payment not found' });

    res.json(payment);
  } catch (err) {
    console.error('Fetch error:', err.message);
    res.status(500).json({ error: 'Error fetching payment' });
  }
};
