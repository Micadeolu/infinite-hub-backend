const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// In-memory balances for Player A and B
let balances = { A: 1000, B: 1000 };

// Buy Credits endpoint
app.post('/buy', (req, res) => {
    const { player, amount, reference } = req.body;
    if (!player || !amount || !reference) return res.status(400).json({ success: false, error: 'Missing parameters' });

    balances[player] += amount;
    return res.json({ success: true, balance: balances[player] });
});

// Withdraw Funds endpoint
app.post('/withdraw', (req, res) => {
    const { player, amount, name, account_number, bank_code } = req.body;
    if (!player || !amount || !name || !account_number || !bank_code)
        return res.status(400).json({ success: false, error: 'Missing parameters' });

    if (amount > balances[player]) return res.json({ success: false, error: 'Insufficient balance' });

    balances[player] -= amount;

    // Simulate withdrawal success
    return res.json({ success: true, balance: balances[player], message: `Withdrawal of ₦${amount} successful for Player ${player}` });
});

app.get('/balances', (req, res) => {
    return res.json(balances);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
