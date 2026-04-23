const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
const DATA_FILE = 'points_data_full.json'; 

app.use(cors());
app.use(express.static(__dirname)); // عشان يقرأ ملف الـ HTML وأي ملفات تانية جنب السيرفر

// الصفحة الرئيسية
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// الـ API اللي بيبعت الداتا
app.get('/api/sites', (req, res) => {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            return res.status(404).json({ error: "File not found" });
        }
        const rawData = fs.readFileSync(DATA_FILE, 'utf8');
        const jsonData = JSON.parse(rawData);
        res.json(jsonData);
    } catch (err) {
        console.error("❌ Error reading JSON:", err);
        res.status(500).json({ error: "Invalid JSON format" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});