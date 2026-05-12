const express = require('express');
const router = express.Router();
const petController = require('../controllers/petController');

// Definir las rutas y asociarlas al controlador
router.get('/', petController.getAllPets); // GET /pets
router.get('/:id', petController.getPetById); // GET /pets/:id
router.post('/', petController.createPet); // POST /pets
router.put('/:id', petController.updatePet); // PUT /pets/:id
router.delete('/:id', petController.deletePet); // DELETE /pets/:id

module.exports = router;
