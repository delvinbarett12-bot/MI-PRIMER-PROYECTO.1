// 1. Creación del objeto literal autoPrincipal
const autoPrincipal = {
    marca: "Toyota",
    modelo: "Corolla",
    ruedas: 4,
    
    arrancar: function() {
        console.log(`El auto ${this.marca} está arrancando.`)
    },
    
    frenar: function() {
        console.log(`El auto ${this.marca} está frenando.`)
    }
};


// 2. Mostrar objeto antes y después de modificar propiedad
console.log("--- Objeto autoPrincipal antes de modificar marca ---");
console.log(autoPrincipal);

// Modificar la marca
autoPrincipal.marca = "Honda";

console.log("\n--- Objeto autoPrincipal después de modificar marca ---");
console.log(autoPrincipal);


// 3. Función constructora Auto
function Auto(marca, modelo, ruedas, year) {
    this.marca = marca;
    this.modelo = modelo;
    this.ruedas = ruedas;
    this.year = year;
    
    this.arrancar = function() {
        console.log(`\nEl auto ${this.marca} ${this.modelo} (${this.year}) está arrancando.`);
    };
    
    this.frenar = function() {
        console.log(`El auto ${this.marca} ${this.modelo} (${this.year}) está frenando.`);
    };
}


// 4. Crear al menos 3 objetos con new Auto()
const auto1 = new Auto("Ford", "Fiesta", 4, 2020);
const auto2 = new Auto("Chevrolet", "Spark", 4, 2018);
const auto3 = new Auto("Volkswagen", "Beetle", 4, 2022);


// 5. Guardar objetos en arreglo autos
const autos = [auto1, auto2, auto3];


// 6. Ejecutar métodos arrancar() y frenar() en al menos 2 autos
console.log("\n--- Ejecución de métodos en autos creados con constructor ---");
auto1.arrancar();
auto1.frenar();

auto3.arrancar();
auto3.frenar();


// 7. Mostrar arreglo completo autos en consola
console.log("\n--- Arreglo completo de autos ---");
console.log(autos);