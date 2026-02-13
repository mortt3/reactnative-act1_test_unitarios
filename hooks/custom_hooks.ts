import comunidadesAutonomas from "./comunidades.json";
//1
export function ParImpar(numero: number): boolean {
    if (numero % 2 === 0) {
        return true;
    }

    return false;
}

export function ParImparExcepcion(numero: number): boolean {
    if (!Number.isInteger(numero)) {
        throw new Error("Error, el numero deve ser entero");
    }

    return numero % 2 === 0;
}


//2
export function contarCaracteres(palabra: String): number {
    return palabra.length
}




//3
/*
export function filtrarMayoresFor(numeros: number[], limite: number): number[] {
    if (numeros.length == 0) {
        return []
    }
    let resultado: number[] = [];

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] > limite) {
            resultado.push(numeros[i]);
        }
    }
    return resultado;
}
*/
//-- otra manera
export function filtrarMayoresForOf(numeros: number[], limite: number): number[] {
    if (numeros.length == 0) {
        return []
    }
    let resultado = [];

    for (let numero of numeros) {
        if (numero > limite) {
            resultado.push(numero);
        }
    }
    return resultado;
}
/*
export function filtrarMayores(numeros: number[], limite: number): number[] {
    return numeros.filter((numero) => numero > limite);
}
*/



//4
/*
export function calcularMedia(notas: number[]): number {
    if (notas.length == 0) {
        return 0
    }
    let suma: number = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i]
    }
    let media: number = suma / notas.length
    return (Number(media.toFixed(2)))
}
*/
export function calcularMediaForOf(notas: number[]): number {
    let longNotas = notas.length
    if (longNotas == 0) {
        return 0
    }
    let suma: number = 0;
    for (let nota of notas) {
        suma += nota
    }
    let media: number = suma / notas.length
    return (Number(media.toFixed(2)))
}





//5
interface User {
    id: Number,
    nombre: String,
}
/*
export function buscarUsuarioPorId(usuarios: User[], id: number): User {
    if (usuarios.length === 0) {
        throw new Error("El array esta vacio")
    }

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].id === id) {
            return usuarios[i]
        }
    } throw new Error("No encontrado")
} */
export function buscarUsuarioPorIdForOf(usuarios: User[], id: number): User {
    if (usuarios.length == 0) {
        throw new Error("El array esta vacio")
    }

    for (let usuario of usuarios) {
        if (usuario.id === id) {
            return usuario
        }
    } throw new Error("No encontrado")
}

//6

interface producto {
    id: number
    nombre: string
    stock: number
}
/*  En cuanto a rendimento este es peor que el for of
export function numeroProductosSinStock(productos: producto[]): number {
    if (productos.length == 0) {
        return 0
    }
    let contador: number = 0
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].stock === 0) {
            contador++
        }
    }
    return contador
}
    
*/
export function numeroProductosSinStockForOf(productos: producto[]): number {
    if (productos.length == 0) {
        return 0
    }
    let contador: number = 0
    for (let producto of productos) {
        if (producto.stock === 0) {
            contador++
        } else if (producto.stock < 0) {
            throw new Error("Error, el producto " + producto.id + " tiene stock negativo")
        }
    }
    return contador
}

// se lo paso por ocmillas porque el json lo tiene asi, es la diferencia nete un objeto en json y un objeto en typescript
interface ComunidadAutonoma {
    "codigo": string
    "nombre": string
}

export function getComunidadesAutonomasByCodigo(codigo: string): ComunidadAutonoma {
    if (codigo.trim().length === 0) {
        throw new Error("Error, el codigo no puede estar vacio")
    }

    for (let comunidad of comunidadesAutonomas.comunidades_autonomas) {
        if (comunidad.codigo === codigo) {
            return comunidad
        }
    }

    throw new Error("No encontrado")
}