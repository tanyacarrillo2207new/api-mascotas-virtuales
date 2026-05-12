const Pet = require('../models/Pet');

// 1. Obtener todas la mascotas (GET /pets)
const getAllPets = async (req, res) => {
    try {
        const pets = await Pet.find();
        res.status(200).json(pets);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las mascotas', error: error.message });
    }
};

//2. Obtener una mascota por ID (GET /pets/:id)
const getPetById = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);
        if (!pet) return res.status(404).json({ mensaje: 'Mascota no encontrada' });
        res.status(200).json(pet);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al buscar la mascota', error: error.message });
    }
};

// 3. Crear una nueva mascota (POST /pets)
const createPet = async (req, res) => {
    try {
        const newPet = new Pet(req.body);
        await newPet.save();
        res.status(201).json(newPet);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear la mascota', error: error.message });
    }
};

// 4. Actusalizar una mascota existente (PUT /pets/:id)
const updatePet = async (req, res) => {
    try {
        const updatedPet = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedPet) return res.status(404).json({ mensaje: 'Mascota no encontrada para actualizar' });
     res.status(200).json(updatedPet);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar la mascota', error: error.message });  
    }
};

//5. Eliminar una mascota (DELETE /pets/:id)
const deletePet = async (req, res) => {
    try {   
        const deletedPet = await Pet.findByIdAndDelete(req.params.id);
        if (!deletedPet) return res.status(404).json({ mensaje: 'Mascota no encontrada para eliminar' });
        res.status(200).json({ mensaje: 'Mascota eliminada exitosamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la mascota', error: error.message });
    }
};

module.exports = {
    getAllPets,
    getPetById,
    createPet,
    updatePet,
    deletePet
};
