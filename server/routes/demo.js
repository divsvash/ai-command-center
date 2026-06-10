const router = require('express').Router();
const { demoHandler } = require('../controllers/demoController');
router.get('/', demoHandler);
module.exports = router;
