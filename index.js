console.log("Calculadora");

// Función para sumar dos números
function add(a, b) {
    return a + b;
}

// Ejemplos de uso
console.log("Suma de 5 y 3:", add(5, 3));
console.log("Suma de 10 y 7:", add(10, 7));
console.log("Suma de -2 y 8:", add(-2, 8));
console.log("Suma de 2.5 y 3.7:", add(2.5, 3.7));

// Función para restar dos números
function subtract(a, b) {
    return a - b;
}

// Ejemplos de uso
console.log("Resta de 10 y 4:", subtract(10, 4));
console.log("Resta de 7 y 9:", subtract(7, 9));
console.log("Resta de 15 y 5:", subtract(15, 5));
console.log("Resta de 3.5 y 1.2:", subtract(3.5, 1.2));

// Función para multiplicar dos números
function multiply(a, b) {
    return a * b;
}

// Ejemplos de uso
console.log("Multiplicación de 5 y 4:", multiply(5, 4));
console.log("Multiplicación de 7 y 3:", multiply(7, 3));
console.log("Multiplicación de 8 y 0:", multiply(8, 0));
console.log("Multiplicación de -6 y 5:", multiply(-6, 5));

// Función para dividir dos números
function divide(a, b) {
    return a / b;
}

// Ejemplos de uso
console.log("División de 20 y 4:", divide(20, 4));
console.log("División de 15 y 3:", divide(15, 3));
console.log("División de 10 y 2:", divide(10, 2));
console.log("División de 7 y 2:", divide(7, 2));

// Función para calcular el factorial de un número
function factorial(n) {
    // Validar que el parámetro sea un número
    if (typeof n !== 'number') {
        throw new Error('El parámetro debe ser un número');
    }
    
    // Validar que sea un número entero
    if (!Number.isInteger(n)) {
        throw new Error('El número debe ser entero');
    }
    
    // Validar que no sea negativo
    if (n < 0) {
        throw new Error('No existe factorial de números negativos');
    }
    
    // Casos base
    if (n === 0 || n === 1) {
        return 1;
    }
    
    // Calcular factorial iterativamente
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Ejemplos de uso
try {
    console.log("Factorial de 5:", factorial(5));    // 120
    console.log("Factorial de 0:", factorial(0));    // 1
    console.log("Factorial de 3:", factorial(3));    // 6
    console.log("Factorial de 1:", factorial(1));    // 1
    console.log("Factorial de 6:", factorial(6));    // 720
    console.log("Factorial de 10:", factorial(10));  // 3628800
}

// Función para calcular exponente
function exponent(base, power) {
    return Math.pow(base, power);
}

// Ejemplos
console.log("2^3:", exponent(2, 3));    // 8
console.log("5^2:", exponent(5, 2));    // 25
console.log("4^-1:", exponent(4, -1));  // 0.25

// Función para calcular raíz cuadrada
function sqrt(n) {
    return Math.sqrt(n);
}

// Ejemplos
console.log("√9:", sqrt(9));      // 3
console.log("√16:", sqrt(16));    // 4
console.log("√2:", sqrt(2));      // 1.4142...
console.log("√0:", sqrt(0));      // 0