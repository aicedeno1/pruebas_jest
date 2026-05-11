const request = require('supertest');
const app = require('../src/app');

describe('User API', () => {

    //Prueba que GET devuelve una lista vacia inicialmente
    test('GET /api/users should return an ampty list initially', async () => {
        const res = await request(app).get('/api/users');
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual([]);
    });

    //Prueba que POST crea un nuevo usuario de forma correcta
    test('POST /api/users should create a new user', async () => {
        const newUser = { name: 'Andres Cedeno', email: 'andres.cedeno@ejemplo.com'}

        const res = await request(app).post('/api/users').send(newUser);
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.name).toBe('Andres Cedeno');
        expect(res.body.email).toBe('andres.cedeno@ejemplo.com')
    });

    //Prueba que el endpoint rechace peticiones invalidas
    test('POST /api/users should fall if data is incomplete', async () => {
        const res = await request(app).post('/api/users').send({name : 'Andres'})
        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty('message', 'Name and email are required')
    });
});