const router = require('express').Router();
const { historyHandler } = require('../controllers/historyController');
router.get('/', historyHandler);
module.exports = router;
