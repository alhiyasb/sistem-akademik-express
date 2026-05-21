const express = require('express');
const router = express.Router();
const mkController = require('../controllers/mkController');

router.get('/', mkController.viewMk);
router.post('/add', mkController.createMk);
router.delete('/:id', mkController.deleteMk);
router.get('/add', (req, res) => res.render('addmk'));
router.get('/edit/:id', mkController.editMk);
router.post('/edit/:id', mkController.updateMk);

module.exports = router;