const express = require('express');
const router = express.Router();

const mahasiswaController = require('../controllers/mhsController');
router.get('/', mahasiswaController.viewMahasiswa);
router.get('/add', mahasiswaController.showaddmhs);
router.post('/add', mahasiswaController.createMahasiswa);
router.get('/edit/:id', mahasiswaController.editMahasiswa);
router.post('/edit/:id', mahasiswaController.updateMahasiswa); 
router.delete('/:id', mahasiswaController.deleteMahasiswa);

module.exports = router;