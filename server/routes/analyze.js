const router = require('express').Router();
const { analyzeHandler } = require('../controllers/analyzeController');
router.post('/', analyzeHandler);
module.exports = router;
