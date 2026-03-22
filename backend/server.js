const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Create Warranty
app.post('/api/warranties', async (req, res) => {
    const {
        client_name, city, address, phone,
        product_name, reference, brand, price,
        avance, duration_months, order_date,
        warranty_number, receipt_number
    } = req.body;

    const total = parseFloat(price) - parseFloat(avance || 0);

    try {
        const query = `
            INSERT INTO warranties 
            (client_name, city, address, phone, product_name, reference, brand, price, avance, total, warranty_number, duration_months, order_date, receipt_number)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const values = [
            client_name, city, address, phone, product_name, reference, brand, price, 
            avance || 0, total, warranty_number, duration_months || 12, order_date, receipt_number
        ];

        const [result] = await db.query(query, values);
        res.status(201).json({ success: true, id: result.insertId });
    } catch (error) {
        console.error('Error saving warranty:', error);
        res.status(500).json({ success: false, error: 'Failed to save warranty' });
    }
});

// List/Search Warranties
app.get('/api/warranties', async (req, res) => {
    const { search } = req.query;
    try {
        let query = 'SELECT * FROM warranties ORDER BY created_at DESC';
        let values = [];

        if (search) {
            query = `SELECT * FROM warranties 
                     WHERE client_name LIKE ? 
                     OR product_name LIKE ? 
                     OR order_date LIKE ? 
                     ORDER BY created_at DESC`;
            const searchParam = `%${search}%`;
            values = [searchParam, searchParam, searchParam];
        }

        const [rows] = await db.query(query, values);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching warranties:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch warranties' });
    }
});

// Get Single Warranty Details
app.get('/api/warranties/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM warranties WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Warranty not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching warranty details:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch warranty details' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
