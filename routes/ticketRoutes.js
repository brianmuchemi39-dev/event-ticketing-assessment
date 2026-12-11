
import express from 'express';

import {
    getAllTickets,
    getTicketById,
    addTicket,
    updateTicket,
    deleteTicket
} from '../controllers/ticketController.js';

const router = express.Router();

// GET all tickets
router.get('/', getAllTickets);

// GET ticket by ID
router.get('/:id', getTicketById);

// POST a new ticket
router.post('/', addTicket);

// PUT update a ticket
router.put('/:id', updateTicket);

// DELETE a ticket
router.delete('/:id', deleteTicket);

export default router;
