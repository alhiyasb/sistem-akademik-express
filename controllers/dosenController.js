const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

// CREATE DOSEN
exports.createDosen = async (req, res) => {
  try {
    const db = getDB();
    const { nip, nama } = req.body;

    const newDosen = { nip, nama };

    await db.collection('dosen').insertOne(newDosen);
    res.redirect('/mahasiswa');
  } catch (err) {
    res.status(500).json(err);
  }
};

// READ ALL
exports.getAllDosen = async (req, res) => {
  try {
    const db = getDB();
    const results = await db.collection('dosen').find().toArray();
    res.json(results);
  } catch (err) {
    res.status(500).json(err);
  }
};

// READ BY ID
exports.getDosenById = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    const result = await db.collection('dosen').findOne({ _id: new ObjectId(id) });
    if (!result) return res.status(404).json({ message: "Data tidak ditemukan" });
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

// UPDATE DOSEN
exports.updateDosen = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    const { nip, nama } = req.body;

    await db.collection('dosen').updateOne(
      { _id: new ObjectId(id) },
      { $set: { nip, nama } }
    );

    res.redirect('/mahasiswa');
  } catch (err) {
    res.status(500).json(err);
  }
};

// DELETE DOSEN
exports.deleteDosen = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    await db.collection('dosen').deleteOne({ _id: new ObjectId(id) });
    res.json({ message: "Data berhasil dihapus" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// EDIT DOSEN
exports.editDosen = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    const result = await db.collection('dosen').findOne({ _id: new ObjectId(id) });
    if (!result) return res.status(404).send("Data tidak ditemukan");

    res.render('editdosen', { data: result });
  } catch (err) {
    res.send(err);
  }
};

exports.showaddDosen = (req, res) => {
  res.render('adddosen');
};