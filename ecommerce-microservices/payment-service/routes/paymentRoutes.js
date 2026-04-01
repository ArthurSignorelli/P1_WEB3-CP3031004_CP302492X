const express = require('express');
const router = express.Router();
const PaymentController = require('../controllers/paymentController');

// Rota para cadastrar pagamento
router.post('/', PaymentController.process);

// Rota para listar pagamentos (pra testar no navegador)
router.get('/', PaymentController.getAll);

module.exports = router;