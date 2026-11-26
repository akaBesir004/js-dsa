function analyzeCarMileage(cars) {
    const totalMileage = cars.reduce((acc, car) => acc + car.mileage, 0);
    const averageMileage = totalMileage / cars.length;
    const highestMileageCar = cars.reduce((prev, current) => (prev.mileage > current.mileage) ? prev : current);
    const lowestMileageCar = cars.reduce((prev, current) => (prev.mileage < current.mileage) ? prev : current);

    return {
        totalMileage,
        averageMileage,
        highestMileageCar,
        lowestMileageCar
    };
}

const cars = [
    { make: "Toyota", model: "Camry", mileage: 50000 },
    { make: "Honda", model: "Civic", mileage: 30000 },
    { make: "Ford", model: "Mustang", mileage: 70000 },
    { make: "Chevrolet", model: "Malibu", mileage: 40000 }
];

console.log(analyzeCarMileage(cars));