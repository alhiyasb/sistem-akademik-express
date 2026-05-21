const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

// CREATE
exports.createMk = async (req, res) => {
    try {
        const db = getDB();
        await db.collection('matakuliah').insertOne({ 
            nama_mk: req.body.nama_mk, 
            pengajar: req.body.pengajar 
        });
        res.redirect('/');
    } catch (err) {
        res.status(500).json(err);
    }
};

// READ ALL
exports.viewMk = async (req, res) => {
    try {
        const db = getDB();
        const mahasiswas = await db.collection('mahasiswa').find().toArray();
        const dosens = await db.collection('dosen').find().toArray();
        const matakuliahs = await db.collection('matakuliah').find().toArray();

        res.render('index', { 
            mahasiswa: mahasiswas, 
            dosen: dosens, 
            matakuliah: matakuliahs 
        }); 
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteMk = async (req, res) => {
    try {
        const db = getDB();
        await db.collection('matakuliah').deleteOne({ _id: new ObjectId(req.params.id) });
        res.json({ message: "Berhasil dihapus" });
    } catch (err) {
        res.status(500).json(err);
    }
};

// TAMPILKAN EDIT
exports.editMk = async (req, res) => {
    try {
        const db = getDB();
        const data = await db.collection('matakuliah').findOne({ _id: new ObjectId(req.params.id) });
        res.render('editmk', { mk: data });
    } catch (err) {
        res.status(500).send(err);
    }
};

// UPDATE
exports.updateMk = async (req, res) => {
    try {
        const db = getDB();
        await db.collection('matakuliah').updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: { nama_mk: req.body.nama_mk, pengajar: req.body.pengajar } }
        );
        res.redirect('/');
    } catch (err) {
        res.status(500).json(err);
    }
};