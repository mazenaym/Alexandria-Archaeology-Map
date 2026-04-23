const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
// Vercel بيحدد الـ Port تلقائياً، فـ الأفضل نستخدم process.env.PORT
const PORT = process.env.PORT || 3000; 

// التعديل الأول: استخدام path.join مع __dirname لضمان الوصول للملف أونلاين
const DATA_FILE = path.join(__dirname, 'points_data_full.json'); 

app.use(cors());
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/sites', (req, res) => {
    try {
        // التأكد من وجود الملف بالمسار الكامل
        if (!fs.existsSync(DATA_FILE)) {
            return res.status(404).json({ error: "File not found at: " + DATA_FILE });
        }
        const rawData = fs.readFileSync(DATA_FILE, 'utf8');
        const jsonData = JSON.parse(rawData);
        res.json(jsonData);
    } catch (err) {
        console.error("❌ Error reading JSON:", err);
        res.status(500).json({ error: "Invalid JSON format" });
    }
});

// السطر ده مهم للـ Local فقط، Vercel بيتجاهله وبيستخدم module.exports
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
}

module.exports = app;