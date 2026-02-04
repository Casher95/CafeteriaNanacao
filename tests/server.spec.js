const request = require("supertest");
const server = require("../index");

describe("Validación de Operaciones CRUD - Cafetería Nanacao", () => {

    // Criterio 1: GET /cafes (3 Puntos)
    test("GET /cafes devuelve status code 200 y el dato es un arreglo con al menos un objeto", async () => {
        const response = await request(server).get("/cafes").send();
        expect(response.statusCode).toBe(200); // Valida status 200 [cite: 48]
        expect(response.body).toBeInstanceOf(Array); // Valida tipo arreglo [cite: 48]
        expect(response.body.length).toBeGreaterThan(0); // Valida al menos 1 objeto [cite: 48]
    });

    // Criterio 2: DELETE 404 (2 Puntos)
    test("Retorna código 404 al intentar eliminar un café con un id inexistente", async () => {
        const idInexistente = 9999;
        const response = await request(server)
            .delete(`/cafes/${idInexistente}`)
            .send();
        expect(response.statusCode).toBe(404); // Valida status 404 [cite: 50]
    });

    // Criterio 3: POST /cafes (2 Puntos)
    test("Ruta POST /cafes agrega un nuevo café y devuelve código 201", async () => {
        const nuevoCafe = { id: 10, nombre: "Espresso Doble" };
        const response = await request(server)
            .post("/cafes")
            .send(nuevoCafe);
        expect(response.statusCode).toBe(201); // Valida status 201 [cite: 52]
        expect(response.body).toContainEqual(nuevoCafe); // Valida que se agregó [cite: 52]
    });

    // Criterio 4: PUT /cafes 400 (3 Puntos)
    test("PUT /cafes devuelve status code 400 si el id del parámetro difiere del id del payload", async () => {
        const idEnParametro = 1;
        const cafeConIdDiferente = { id: 5, nombre: "Latte" };
        const response = await request(server)
            .put(`/cafes/${idEnParametro}`)
            .send(cafeConIdDiferente);
        expect(response.statusCode).toBe(400); // Valida status 400 ante ids distintos [cite: 53]
    });

});