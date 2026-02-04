const express = require('express');
const app = express();
const cafes = require('./cafes.json');

app.use(express.json());

// 1. GET /cafes: Devuelve todos los cafés
app.get("/cafes", (req, res) => {
    res.status(200).send(cafes);
});

// 2. DELETE /cafes/:id: Elimina café si existe, sino 404
app.delete("/cafes/:id", (req, res) => {
    const { id } = req.params;
    const cafeIndexFound = cafes.findIndex(c => c.id == id);
    if (cafeIndexFound >= 0) {
        cafes.splice(cafeIndexFound, 1);
        res.send(cafes);
    } else {
        res.status(404).send({ message: "No se encontró ningún café con ese id" });
    }
});

// 3. POST /cafes: Agrega un nuevo café
app.post("/cafes", (req, res) => {
    const cafe = req.body;
    cafes.push(cafe);
    res.status(201).send(cafes);
});

// 4. PUT /cafes/:id: Actualiza café validando ID coincidente
app.put("/cafes/:id", (req, res) => {
    const cafe = req.body;
    const { id } = req.params;
    if (id != cafe.id) {
        return res.status(400).send({
            message: "El id del parámetro no coincide con el id del café recibido",
        });
    }
    const cafeIndexFound = cafes.findIndex((p) => p.id == id);
    if (cafeIndexFound >= 0) {
        cafes[cafeIndexFound] = cafe;
        res.send(cafes);
    } else {
        res.status(404).send({ message: "No se encontró ningún café con ese id" });
    }
});

module.exports = app;