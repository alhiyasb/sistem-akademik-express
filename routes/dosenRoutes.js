const express = require('express');
const router = express.Router();

const dosenController = require('../controllers/dosenController');
router.get('/add', dosenController.showaddDosen);
router.post('/add', dosenController.createDosen); 
router.get('/', dosenController.getAllDosen);
router.get('/:id', dosenController.getDosenById);
router.get('/edit/:id', dosenController.editDosen);
router.post('/edit/:id', dosenController.updateDosen); 
router.delete('/:id', dosenController.deleteDosen);

module.exports = router;