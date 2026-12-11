
import database from '../Db/data.js';

let events = database.events;

// GET all events
export const getAllEvents = (req, res) => {
    return res.status(200).json({
        message: 'Events retrieved successfully',
        events
    });
};

// GET event by ID
export const getEventById = (req, res) => {

    const { id } = req.params;

    const event = events.find((e) => e.id === Number(id));

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    return res.status(200).json(event);
};

// POST a new event
export const addEvent = (req, res) => {

    const { title, venue, date, price, capacity } = req.body;

    // Validate required fields
    if (
        !title ||
        !venue ||
        !date ||
        price === undefined ||
        capacity === undefined
    ) {
        return res.status(400).json({
            message: 'All event fields are required'
        });
    }

    if (
        typeof price !== 'number' ||
        price < 0 ||
        !Number.isInteger(capacity) ||
        capacity < 0
    ) {
        return res.status(400).json({
            message: 'Price must be a non-negative number and capacity must be a non-negative integer'
        });
    }

    const newEvent = {
        id: events.length > 0
            ? Math.max(...events.map(e => e.id)) + 1
            : 1,
        title,
        venue,
        date,
        price,
        capacity
    };

    events.push(newEvent);

    return res.status(201).json({
        message: 'Event added successfully',
        event: newEvent
    });
};

// PUT update an event
export const updateEvent = (req, res) => {

    const { id } = req.params;
    const { title, venue, date, price, capacity } = req.body;

    const event = events.find((e) => e.id === Number(id));

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    // Validate required fields
    if (
        !title ||
        !venue ||
        !date ||
        price === undefined ||
        capacity === undefined
    ) {
        return res.status(400).json({
            message: 'All event fields are required'
        });
    }

    if (
        typeof price !== 'number' ||
        price < 0 ||
        !Number.isInteger(capacity) ||
        capacity < 0
    ) {
        return res.status(400).json({
            message: 'Price must be a non-negative number and capacity must be a non-negative integer'
        });
    }

    event.title = title;
    event.venue = venue;
    event.date = date;
    event.price = price;
    event.capacity = capacity;

    return res.status(200).json({
        message: 'Event updated successfully',
        event
    });
};

// DELETE an event
export const deleteEvent = (req, res) => {

    const { id } = req.params;

    const eventIndex = events.findIndex(
        (e) => e.id === Number(id)
    );

    if (eventIndex === -1) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    events.splice(eventIndex, 1);

    return res.status(200).json({
        message: 'Event deleted successfully'
    });
};
