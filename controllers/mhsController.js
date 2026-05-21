const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

// CREATE MAHASISWA
exports.createMahasiswa = async (req, res) => {
  try {
    const db = getDB();
    let { nrp, nama, mk_diambil } = req.body;

    if (!mk_diambil) {
      mk_diambil = [];
    } else if (!Array.isArray(mk_diambil)) {
      mk_diambil = [mk_diambil];
    }

    const newMahasiswa = {
      nrp: nrp,
      nama: nama,
      mk_diambil: mk_diambil
    };

    await db.collection('mahasiswa').insertOne(newMahasiswa);
    res.redirect('/mahasiswa');
  } catch (err) {
    res.status(500).json(err);
  }
};

// READ ALL
exports.getAllMahasiswa = async (req, res) => {
  try {
    const db = getDB();
    const results = await db.collection('mahasiswa').find().toArray();
    res.json(results);
  } catch (err) {
    res.status(500).json(err);
  }
};

// READ BY ID
exports.getMahasiswaById = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    const result = await db.collection('mahasiswa').findOne({ _id: new ObjectId(id) });
    if (!result) return res.status(404).json({ message: "Data tidak ditemukan" });
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

// UPDATE MAHASISWA
exports.updateMahasiswa = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    let { nrp, nama, mk_diambil } = req.body;

    if (!mk_diambil) {
      mk_diambil = [];
    } else if (!Array.isArray(mk_diambil)) {
      mk_diambil = [mk_diambil];
    }

    await db.collection('mahasiswa').updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          nrp: nrp,
          nama: nama,
          mk_diambil: mk_diambil
        }
      }
    );

    res.redirect('/mahasiswa');
  } catch (err) {
    res.status(500).json(err);
  }
};

// DELETE 
exports.deleteMahasiswa = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    await db.collection('mahasiswa').deleteOne({ _id: new ObjectId(id) });
    res.redirect('/mahasiswa'); 
  } catch (err) {
    res.status(500).json(err);
  }
};

// EDIT 
exports.editMahasiswa = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;

    const result = await db.collection('mahasiswa').findOne({ _id: new ObjectId(id) });
    if (!result) return res.status(404).send("Data tidak ditemukan");
    const matakuliah = await db.collection('matakuliah').find().toArray();

    res.render('editmhs', { data: result, matakuliah: matakuliah });
  } catch (err) {
    res.send(err);
  }
};

// TAMPILAN UTAMA (
exports.viewMahasiswa = async (req, res) => {
  try {
    const db = getDB();
    const mahasiswa = await db.collection('mahasiswa').find().toArray();
    const dosen = await db.collection('dosen').find().toArray();
    const matakuliah = await db.collection('matakuliah').find().toArray();

    res.render('index', { mahasiswa, dosen, matakuliah });
  } catch (err) {
    res.send(err);
  }
};

exports.showaddmhs = async (req, res) => {
  try {
    const db = getDB();
    const matakuliah = await db.collection('matakuliah').find().toArray();
    res.render('addmhs', { matakuliah });
  } catch (err) {
    res.send(err);
  }
};