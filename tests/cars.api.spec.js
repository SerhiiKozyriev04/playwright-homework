
import { test, expect } from '../fixtures/userGaragePage.js';

test('Should create a car with valid data', async ({ request }) => {
    const carData = {
        carBrandId: 1,
        carModelId: 1,
        mileage: 122
    };

    let carId;

    try {
        const response = await request.post('/api/cars', {
            data: carData
        });

        const body = await response.json();

        carId = body.data?.id;

        // Swagger documents 200, but the API returns 201 Created.
        expect(response.status()).toBe(201);
        expect(body.status).toBe('ok');
        expect(body.data.id).toBeGreaterThan(0);
        expect(body.data.carBrandId).toBe(carData.carBrandId);
        expect(body.data.carModelId).toBe(carData.carModelId);
        expect(body.data.initialMileage).toBe(carData.mileage);
        expect(body.data.mileage).toBe(carData.mileage);
        expect(body.data.brand).toBe('Audi');
        expect(body.data.model).toBe('TT');

    } finally {
        if (carId) {
            const deleteResponse = await request.delete(
                `/api/cars/${carId}`
            );

            expect(deleteResponse.status()).toBe(200);

            const deleteBody = await deleteResponse.json();

            expect(deleteBody.status).toBe('ok');
            expect(deleteBody.data.carId).toBe(carId);
        }
    }
});

test('Should not create a car without brand ID', async ({ request }) => {
    const response = await request.post('/api/cars', {
        data: {
            carModelId: 1,
            mileage: 122
        }
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body.status).toBe('error');
    expect(body.message).toBeTruthy();
});

test('Should not create a car with negative mileage', async ({ request }) => {
    const response = await request.post('/api/cars', {
        data: {
            carBrandId: 1,
            carModelId: 1,
            mileage: -100
        }
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body.status).toBe('error');
    expect(body.message).toBeTruthy();
});
