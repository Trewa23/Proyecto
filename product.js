// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
    },
    descripcion: {
        type: String,
        required: true,
    },
    precio: {
        type: Number,
        required: true,
    },
    categoria: {
        type: String,
        required: true,
    }
}, { timestamps: true });

// Optimización: Creación de un índice en el campo 'nombre'
// para acelerar las búsquedas por nombre del producto
productSchema.index({ nombre: 1 });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;