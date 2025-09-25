// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Operación: Create (Crear)
router.post('/', async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).send(product);
    } catch (err) {
        res.status(400).send(err);
    }
});

// Operación: Read (Leer) - Obtener todos los productos (con paginación y proyección)
router.get('/', async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;

        const products = await Product.find()
            // Optimización: Paginación para manejar grandes volúmenes de datos
            .skip((page - 1) * limit)
            .limit(parseInt(limit))
            // Optimización: Proyección de campos para devolver solo los datos necesarios
            .select('nombre precio categoria');

        res.status(200).send(products);
    } catch (err) {
        res.status(500).send(err);
    }
});

// Operación: Read (Leer) - Obtener un producto por ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).send();
        }
        res.status(200).send(product);
    } catch (err) {
        res.status(500).send(err);
    }
});

// Operación: Update (Actualizar)
router.patch('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!product) {
            return res.status(404).send();
        }
        res.status(200).send(product);
    } catch (err) {
        res.status(400).send(err);
    }
});

// Operación: Delete (Eliminar)
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).send();
        }
        res.status(200).send(product);
    } catch (err) {
        res.status(500).send(err);
    }
});

module.exports = router;