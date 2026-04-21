const express = require('express');
const app = express();

app.use(express.json());

let productos = [
    { id: 1, nombre: 'Cuaderno argollado', categoria: 'Papelería', precio: 15000, stock: 50 },
    { id: 2, nombre: 'Set resaltadores pastel', categoria: 'Arte', precio: 12000, stock: 30 }
];

// 1. GET (Leer)
app.get('/api/productos', (req, res) => {
    res.status(200).json({
        mensaje: "Inventario recuperado con éxito",
        total: productos.length,
        datos: productos
    });
});

// 2. POST (Crear)
app.post('/api/productos', (req, res) => {
    const { nombre, categoria, precio, stock } = req.body;
    if (!nombre || !precio) {
        return res.status(400).json({ error: "El nombre y el precio son obligatorios" });
    }
    const nuevoProducto = {
        id: productos.length > 0 ? productos[productos.length - 1].id + 1 : 1,
        nombre, categoria, precio, stock: stock || 0
    };
    productos.push(nuevoProducto);
    res.status(201).json({ mensaje: "Producto creado exitosamente", datos: nuevoProducto });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("🚀 Sistema de CajiPaper ejecutándose en http://localhost:3000");
});