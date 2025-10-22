const router = require('express').Router();
const ctl = require('../controllers/dataController');

router.get('/categories', ctl.getCategories);
router.get('/products',   ctl.getProducts);
router.get('/users',      ctl.getUsers);

module.exports = router;
