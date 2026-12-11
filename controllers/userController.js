
import database from '../Db/data.js';

let users = database.users;

// GET all users
export const getAllUsers = (req, res) => {
    return res.status(200).json({
        message: 'Users retrieved successfully',
        users
    });
};

export const getUserById = (req, res) => {

    const { id } = req.params;

    const user = users.find((u) => u.id === Number(id));

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    return res.status(200).json(user);
};

export const addUser = (req, res) => {

    const { name, email } = req.body;

    // Validate required fields
    if (!name || !email) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    const newUser = {
        id: users.length > 0
            ? Math.max(...users.map(u => u.id)) + 1
            : 1,
        name,
        email
    };

    users.push(newUser);

    return res.status(201).json({
        message: 'User added successfully',
        user: newUser
    });
};

export const updateUser = (req, res) => {

    const { id } = req.params;
    const { name, email } = req.body;

    const user = users.find((u) => u.id === Number(id));

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    if (!name || !email) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    user.name = name;
    user.email = email;

    return res.status(200).json({
        message: 'User updated successfully',
        user
    });
};

export const deleteUser = (req, res) => {

    const { id } = req.params;

    const userIndex = users.findIndex(
        (u) => u.id === Number(id)
    );

    if (userIndex === -1) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    users.splice(userIndex, 1);

    return res.status(200).json({
        message: 'User deleted successfully'
    });
};
