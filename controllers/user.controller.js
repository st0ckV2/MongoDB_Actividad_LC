const User = require('../models/user.model');

// Obtener todos los usuarios
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({});
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los usuarios', error });
    }
}

const createUser = async (req, res) => {
    try {
        const userData = req.body;
        const nuevoUsuario = await User.create(userData);
        res.status(201).json(nuevoUsuario);
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el usuario', error });
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await User.find({_id: id});
        if (!usuario) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        const usuarioEliminado = await User.deleteOne({_id: id});
        res.status(200).json({message: 'Usiario eliminado correctamente', usuarioEliminado});
    }
    catch (error) {
        res.status(500).json({ message: 'Error al eliminar el usuario', error });
    
    }
}

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const usuarioActualizado = await User.findByIdAndUpdate(id, req.body, { new: true });
        const usuario = await User.find({_id: id});
        if (!usuario) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        res.status(200).json({message: 'Usuario actualizado correctamente', usuarioActualizado});
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar el usuario', error });
    }
}

module.exports = {
    getAllUsers,
    createUser,
    deleteUser,
    updateUser
};