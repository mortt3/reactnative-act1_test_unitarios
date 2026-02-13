import { buscarUsuarioPorIdForOf, calcularMediaForOf, contarCaracteres, filtrarMayoresForOf, getComunidadesAutonomasByCodigo, numeroProductosSinStockForOf, ParImpar, ParImparExcepcion } from "../custom_hooks";

describe("Test del fichero custom_hooks.ts, función ParImpar", () => {
    test("Pasamos el parametro 20 ---> true", () => {
        expect(ParImpar(20)).toBe(true);
    })
    test("Pasamos el parametro 1 ---> false", () => {
        expect(ParImpar(1)).toBe(false);
    })
    test("Pasamos el parametro 1.5 ---> false", () => {
        expect(ParImpar(1.5)).toBe(false);
    })
    test("Pasamos el parametro 0 ---> true", () => {
        expect(ParImpar(0)).toBe(true);
    })
})
describe("Test del fichero custom_hooks.ts, función ParImparExcepcion", () => {
    test("Pasamos el parametro 20 ---> true", () => {
        expect(() => {
            ParImparExcepcion(1.5)
        }).toThrow(new Error("Error, el numero deve ser entero"));
    })

    test("Pasamos el parametro 20 ---> true", () => {
        expect(ParImparExcepcion(20)).toBe(true);
    })
})

/////////////////////////////////////////////////////////////////////////////////////////////////////

describe("Test del fichero custom_hooks.ts, función contarCaracteres", () => {
    test("Pasamos el parametro Hola ---> 4", () => {
        expect(contarCaracteres("Hola")).toBe(4);
    })
    test("Pasamos el parametro \"\" ---> 0", () => {
        expect(contarCaracteres("")).toBe(0);
    })
    test("Pasamos el parametro \" \" ---> 1", () => {
        expect(contarCaracteres(" ")).toBe(1);
    })

})

/////////////////////////////////////////////////////////////////////////////////////////////////////

describe("Test del fichero custom_hooks.ts, función filtrarMayores", () => {
    test("Pasamos el parametro [1,2,3,4,5] y 2 ---> [3,4,5]", () => {
        expect(filtrarMayoresForOf([1, 2, 3, 4, 5], 2)).toStrictEqual([3, 4, 5]);
    })

    test("Pasamos el parametro [1,2,3,4,5] y 10 ---> []", () => {
        expect(filtrarMayoresForOf([1, 2, 3, 4, 5], 10)).toStrictEqual([]);
    })
    test("Pasamos el parametro [] y 10 ---> []", () => {
        expect(filtrarMayoresForOf([], 10)).toStrictEqual([]);
    })

})

/////////////////////////////////////////////////////////////////////////////////////////////////////

describe("Test del fichero custom_hooks.ts, función calcularMedia", () => {
    test("Pasamos el parametro [10, 10, 10, 10, 10]  ---> 10", () => {
        expect(calcularMediaForOf([10, 10, 10, 10, 10])).toBe(10);
    })
    test("Pasamos el parametro [0, 4, 10, 5, 9]  ---> 5.6", () => {
        expect(calcularMediaForOf([0, 4, 10, 5, 9])).toBe(5.6);
    })
    test("Pasamos el parametro [ 9]  ---> 9", () => {
        expect(calcularMediaForOf([9])).toBe(9);
    })
    test("Pasamos el parametro [0, 10,-7,6]  ---> 2.25", () => {
        expect(calcularMediaForOf([0, 10, -7, 6])).toBe(2.25);
    })
    test("Pasamos el parametro []  ---> 0", () => {
        expect(calcularMediaForOf([])).toBe(0);
    })
})

/////////////////////////////////////////////////////////////////////////////////////////////////////

describe("Test del fichero custom_hooks.ts, función buscarUsuarioPorId", () => {
    test("Pasamos el parametro [ ,1]  ---> a manolo", () => {
        expect(() => buscarUsuarioPorIdForOf([], 1)).toThrow(new Error("El array esta vacio"));
    })
    test("Devuelve el usuario correcto", () => {
        expect(buscarUsuarioPorIdForOf(usuarios, 1)).toEqual({ nombre: "Javier", id: 1 });
    });
    test("Devuelve que el usuario no existe", () => {
        expect(() => buscarUsuarioPorIdForOf(usuarios, 99)).toThrow(new Error("No encontrado"));
    });
    let usuarios = [
        { nombre: "Javier", id: 1 },
        { nombre: "Maria", id: 2 },
        { nombre: "Pepe", id: 3 }
    ]
})

/////////////////////////////////////////////////////////////////////////////////////////////////////

describe("Test del fichero custom_hooks.ts, función numeroProductosSinStock", () => {
    test("Pasamos el parametro [ ]  ---> 0", () => {
        expect(numeroProductosSinStockForOf([])).toBe(0);
    })
    const productosWithOutStock = [
        { id: 1, nombre: "Galletas", stock: 0 },
        { id: 2, nombre: "Chocolatinas", stock: 0 },
        { id: 3, nombre: "Patatas", stock: 0 }
    ]
    test("Pasamos el parametro [productosWithOutStock]  ---> 0", () => {
        expect(numeroProductosSinStockForOf(productosWithOutStock)).toBe(3);
    })

    const productosWithNegativeStock = [
        { id: 1, nombre: "Galletas", stock: 10 },
        { id: 2, nombre: "Chocolatinas", stock: -9 },
        { id: 3, nombre: "Patatas", stock: 100 }
    ]
    test("Pasamos el parametro [productosWithNegativeStock]  ---> Error, el producto 2 tiene stock negativo", () => {
        expect(() => { numeroProductosSinStockForOf(productosWithNegativeStock) }).toThrow(new Error("Error, el producto 2 tiene stock negativo"));
    })

    const productosWithStockAndOutStock = [
        { id: 1, nombre: "Galletas", stock: 10 },
        { id: 2, nombre: "Chocolatinas", stock: 0 },
        { id: 3, nombre: "Patatas", stock: 100 }
    ]
    test("Pasamos el parametro [ productosWithStockAndOutStock]  ---> 1", () => {
        expect(numeroProductosSinStockForOf(productosWithStockAndOutStock)).toBe(1);
    })

})

/////////////////////////////////////////////////////////////////////////////////////////////////////

describe("Test del fichero custom_hooks.ts, función getComunidadesAutonomasByCodigo", () => {
    test("Pasamos el codigo vacio ---> Error, el codigo no puede estar vacio", () => {
        expect(() => { getComunidadesAutonomasByCodigo("") }).toThrow(new Error("Error, el codigo no puede estar vacio"));
    })
    test("Pasamos el codigo vacio ---> Error, el codigo no puede estar vacio", () => {
        expect(() => { getComunidadesAutonomasByCodigo(" ") }).toThrow(new Error("Error, el codigo no puede estar vacio"));
    })
    test("Pasamos el parametro que no existe GA ---> No encontrado", () => {
        expect(() => { getComunidadesAutonomasByCodigo("GA") }).toThrow(new Error("No encontrado"));
    })
    test("Pasamos el parametro AR ---> Aragón", () => {
        expect(getComunidadesAutonomasByCodigo("AR")).toEqual({ "codigo": "AR", "nombre": "Aragón" }); // se pone "" porque el json lo tiene asi
    })
    test("Pasamos el parametro MD ---> Madrid", () => {
        expect(getComunidadesAutonomasByCodigo("MD")).toEqual({ codigo: "MD", nombre: "Madrid" }); // al no poner comillas no da error porque typescript lo interpreta como una variable y es un toEqual y on toStrictEqual si da error

    })
})


