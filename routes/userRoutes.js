
import express from 'express';

import {
    getAllUsers,
    getUserById,
    addUser,
    updateUser,
    deleteUser
} from '../controllers/userController.js';

const router = express.Router();

// GET all users
router.get('/', getAllUsers);

// GET one user
router.get('/:id', getUserById);

// POST a new user
router.post('/', addUser);

// PUT update a user
router.put('/:id', updateUser);

// DELETE a user
router.delete('/:id', deleteUser);

export default router;
