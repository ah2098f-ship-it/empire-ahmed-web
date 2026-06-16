const express = require('express');
const cors = require('cors');
const app = express();

const API_KEY = "290d9da4b0e8dbff9dca9173a2c2f6cf";

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API Endpoints
app.post('/api/balance', (req, res) => {
    res.json({ balance: 4500.75, api_key_used: API_KEY });
});

app.post('/api/order', (req, res) => {
    const { link, quantity } = req.body;
    res.json({ 
        order_id: Math.floor(Math.random() * 999999), 
        message: "✅ تم تنفيذ الأمر الملكي بنجاح"
    });
});

module.exports = app;
