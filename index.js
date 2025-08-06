const express = require('express');
const mongoose = require('mongoose');
const bd = require('mongoose');
const cliente = require('./models/clientes');
const clientes = require('./models/clientes');
require('dotenv').config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("Estado de coneccion: Operativa"))
.catch(err => console.error("Error en la conexion", err));

// Endpoint para crear un nuevo cliente
app.post('/cliente', async (req, res) => { 
    try {
        const nuevoCliente = new clientes(req.body);
        const clienteGuardado = await nuevoCliente.save();
        res.status(201).json(clienteGuardado);
    } catch (error) {
        res.status(400).json({ error: "Error al guardar cliente" });
    }
});

// Endpoint para obtener todos los clientes
app.get('/clientes', async (req, res) => {
    try {
        const listaClientes = await clientes.find();
        res.status(200).json(listaClientes);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener clientes" });
    }
});

// Endpoint para actualizar cliente por ID
app.put('/clientes/:id', async (req, res) => {
    try {
        const clienteActualizado = await clientes.findByIdAndUpdate(
            req.params.id,{
                nombre: req.body.nombre,
                edad: req.body.edad,
                direccion: req.body.direccion
            },
            {new : true}
        );
        if (!clienteActualizado) {
            return res.status(404).json({error: 'cliente no encontrado'})
        }

        res.json(clienteActualizado);

    } catch (error) {
        res.status(400).json({ error: "Error al actualizar datos"});
    }
});

// puerto
const port = process.env.port || 3000;
app.listen(port, () => {
    console.log("Servidor operativo en el puerto 3000 o", port);
});