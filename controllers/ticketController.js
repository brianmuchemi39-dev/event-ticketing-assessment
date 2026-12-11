
import database from '../Db/data.js';

let tickets = database.tickets;
let users = database.users;
let events = database.events;

// GET all tickets
export const getAllTickets = (req, res) => {
    return res.status(200).json({
        message: 'Tickets retrieved successfully',
        tickets
    });
};

// GET ticket by ID
export const getTicketById = (req, res) => {

    const { id } = req.params;

    const ticket = tickets.find((t) => t.id === Number(id));

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    return res.status(200).json(ticket);
};

// POST a new ticket
export const addTicket = (req, res) => {

    const { userId, eventId, quantity, status } = req.body;

    // Validate required fields
    if (
        userId === undefined ||
        eventId === undefined ||
        quantity === undefined ||
        !status
    ) {
        return res.status(400).json({
            message: 'userId, eventId, quantity and status are required'
        });
    }

    // Validate quantity
    if (!Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).json({
            message: 'Quantity must be a positive integer'
        });
    }

    // Validate ticket status
    if (!['booked', 'cancelled'].includes(status)) {
        return res.status(400).json({
            message: 'Status must be booked or cancelled'
        });
    }

    // Check if user exists
    const user = users.find((u) => u.id === Number(userId));

    if (!user) {
        return res.status(404).json({
            message: 'User does not exist'
        });
    }

    // Check if event exists
    const event = events.find((e) => e.id === Number(eventId));

    if (!event) {
        return res.status(404).json({
            message: 'Event does not exist'
        });
    }

    // BONUS: Check event capacity
    if (status === 'booked') {

        const bookedTickets = tickets
            .filter((t) =>
                t.eventId === event.id && t.status === 'booked'
            )
            .reduce((total, t) => total + t.quantity, 0);

        if (bookedTickets + quantity > event.capacity) {
            return res.status(400).json({
                message: 'Event capacity exceeded. Not enough tickets available.'
            });
        }
    }

    const newTicket = {
        id: tickets.length > 0
            ? Math.max(...tickets.map(t => t.id)) + 1
            : 1,
        userId: Number(userId),
        eventId: Number(eventId),
        quantity,
        status
    };

    tickets.push(newTicket);

    return res.status(201).json({
        message: 'Ticket created successfully',
        ticket: newTicket
    });
};

// PUT update a ticket
export const updateTicket = (req, res) => {

    const { id } = req.params;
    const { userId, eventId, quantity, status } = req.body;

    const ticket = tickets.find((t) => t.id === Number(id));

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    // Validate required fields
    if (
        userId === undefined ||
        eventId === undefined ||
        quantity === undefined ||
        !status
    ) {
        return res.status(400).json({
            message: 'userId, eventId, quantity and status are required'
        });
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).json({
            message: 'Quantity must be a positive integer'
        });
    }

    if (!['booked', 'cancelled'].includes(status)) {
        return res.status(400).json({
            message: 'Status must be booked or cancelled'
        });
    }

    // Check if user exists
    const user = users.find((u) => u.id === Number(userId));

    if (!user) {
        return res.status(404).json({
            message: 'User does not exist'
        });
    }

    // Check if event exists
    const event = events.find((e) => e.id === Number(eventId));

    if (!event) {
        return res.status(404).json({
            message: 'Event does not exist'
        });
    }

    // Check capacity when booking or changing event
    if (status === 'booked') {

        const bookedTickets = tickets
            .filter((t) =>
                t.eventId === event.id &&
                t.status === 'booked' &&
                t.id !== ticket.id
            )
            .reduce((total, t) => total + t.quantity, 0);

        if (bookedTickets + quantity > event.capacity) {
            return res.status(400).json({
                message: 'Event capacity exceeded. Not enough tickets available.'
            });
        }
    }

    ticket.userId = Number(userId);
    ticket.eventId = Number(eventId);
    ticket.quantity = quantity;
    ticket.status = status;

    return res.status(200).json({
        message: 'Ticket updated successfully',
        ticket
    });
};

// DELETE a ticket
export const deleteTicket = (req, res) => {

    const { id } = req.params;

    const ticketIndex = tickets.findIndex(
        (t) => t.id === Number(id)
    );

    if (ticketIndex === -1) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    tickets.splice(ticketIndex, 1);

    return res.status(200).json({
        message: 'Ticket deleted successfully'
    });
};
