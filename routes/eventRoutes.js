
import express from 'express';

import {
    getAllEvents,
    getEventById,
    addEvent,
    updateEvent,
    deleteEvent
} from '../controllers/eventController.js';

const router = express.Router();

// GET all events
router.get('/', getAllEvents);

// GET event by ID
router.get('/:id', getEventById);

// POST a new event
router.post('/', addEvent);

// PUT update an event
router.put('/:id', updateEvent);

// DELETE an event
router.delete('/:id', deleteEvent);

export default router;
