const express = require('express');
const ticketController = require('../controllers/ticket.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(protect);

router.post('/', ticketController.createTicket);
router.get('/', ticketController.getTickets);


router.patch('/:id', authorize('agent', 'admin'), ticketController.updateTicket);

router.post('/:id/comments', ticketController.addComment);

router.post('/:id/assign', authorize('admin'), ticketController.assignTicket);

module.exports = router;