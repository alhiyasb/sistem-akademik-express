global.crypto = require('crypto'); // Perbaikan bug crypto di Ubuntu
const express = require('express');
const app = express();
const PORT = 3000;

// Import koneksi database (Pastikan path-nya sesuai dengan file db.js kamu)
const { connectDB } = require('./config/db');

// 1. IMPORT ROUTE MODULAR
const mahasiswaRoutes = require('./routes/mhsRoutes');
const dosenRoutes = require('./routes/dosenRoutes');

// 2. TEMPLATE ENGINE & BODY PARSER
app.set('view engine', 'ejs');
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

// 3. PENGALIHAN UTAMA
app.get('/', (req, res) => {
    res.redirect('/matakuliah');
});

// 4. ROUTE PREFIX
app.use('/mahasiswa', mahasiswaRoutes);
app.use('/dosen', dosenRoutes);

const mkRoutes = require('./routes/mkRoutes');
app.use('/matakuliah', mkRoutes);

// 5. JALANKAN DATABASE BARU JALANKAN SERVER
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`==================================================`);
        console.log(`[SERVER] Aktif & Berjalan di http://localhost:${PORT}`);
        console.log(`[DATABASE] Sukses Terhubung ke MongoDB!`);
        console.log(`==================================================`);
    });
}).catch((err) => {
    console.error("Gagal menyalakan server karena database error:", err);
});