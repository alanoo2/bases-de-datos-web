/********* Declaracion de funciones **************/

// Funcion Normal
function cuadrado1(x){
    return x*x
}
// Invocacion de funciones
let res = cuadrado1(3)
console.log(res)


//=======================================================
/***** Expresion Funcion ********/
const cuadrado2 = function(x){
    return x*x
}
// Invocacion de funciones
let res2 = cuadrado2(3)
console.log(res2)



// =========================================>>>>>>>>>→→→→→→→→→→→→→→→→→→→→→
// Arrow Function
const cuadrado3 = (x) => {
    return x*x
} 
// Invocacion Arrow Funciton
let res3 = cuadrado3(3)
console.log(res3)

// Si el cuerpo de la funcion flecha es una sola
// instruccion de retorno, entonces pueden omitirse
// las llaves del cuerpo
const cuadrado4 = (x) => x*x
let res4 = cuadrado4(4)
console.log(res4) 

// Funciones flecha sin parametros
const saludar = (x) => {
    console.log('Hola')
}

saludar()

/******** Propiedades de las funciones ***********/
// UNA FUNCION ES CONSIDERADO UN OBJETO
console.log(typeof saludar)
/** Es posible inluir la referencia de una funcion
 * en un arreglo */
const arr1 = [saludar(), cuadrado4]
console.log(arr1[1](5))

/* Es posible declarar un afuncion dentro de otra funcion
 la funcion interna no es visivle desde el exterior*/
const hipotenusa = (catetoOpuesto, catetoAdyacente) => {
    function raizCuadrada(x) {
        return Math.sqrt(x)
    }

    function cuadrado(x) { return x*x }

    return raizCuadrada(cuadrado(catetoOpuesto) +
                        cuadrado(catetoAdyacente) 
                        )
}

// console.log(hipotenusa(3, 4) )
// Una funcion anidada no es visible desde el exterior
// console.log(raizCuadrada(2) )
// console.log(cuadrado(3) )

/* Cuando se asigna la referencia de una funcion 
    (y en general de un objeto) a un identificador,
    conviene utilizar una constante y no variable, para prevenir
    que no se cambie la referencia de la fucnion */
/*
// Uso no recomendado
let despedir = () => 'Adios'
console.log(despedir())

despedir = () => 'Estas despedido!'
console.log(despedir())
*/
// no deja porque es una constante
// saludar = () => 'Hello'


const triangulo1 = {
    catetoAdyacente: 3,
    catetoOpuesto: 4,
    hipotenusa() {
        return Math.sqrt(this.catetoAdyacente*this.catetoAdyacente 
                        + this.catetoOpuesto*this.catetoOpuesto
                    )}
}

console.log(triangulo1.hipotenusa() )

// Crear funcion para calcular el perimetro
// const peri = () => this.catetoAdyacente + this.catetoOpuesto + this.hipotenusa()

// No tiene sentido invocar peri() fuera del objeto triangylo1
//console.log(peri() )

// Agregar dinamicamente la funcin al objeto
// triangulo1.perimetro = peri
// console.log(triangulo1.perimetro() )

/********** Funciones constructoras  **********/

// Funcion constructora de objetos de triangulos rectangulos
function TrianguloRectangulo(catOpuesto, catAdyacente){
    // Asignar valro de los parametros a las proipiedades 
    this.catOpuesto = catOpuesto
    this.catAdyacente = catAdyacente

    // Metodo para calcular la hipotenusa
    this.hipotenusa = function() {
        return Math.sqrt((this.catOpuesto*this.catOpuesto) + (this.catAdyacente*this.catAdyacente))
    }
    this.perimetro = function() {
        return this.catOpuesto + this.catAdyacente + this.hipotenusa()
    }
}

const tr1 = new TrianguloRectangulo(3, 5)
const tr2 = new TrianguloRectangulo(4, 5)

console.log(tr1.hipotenusa() )

/************  *********/

console.log

// Se puede establecer un valor por omision de un aprametro
// por si la invocacion no inclute el argumento correspondiente
function sumar(x, y=0){
    return x + y
}

console.log(sumar(3,4) )
console.log(sumar(3) )

// Se puede indicar un numero indeterminado de parametros
// con parametros de tipo 'rest'
function sumar2(x=0, ...rest) {
    console.log(x)
    console.log(rest)
    let total = x
    for (let v of rest){
        total += v
    }

    return total
}

console.log(sumar2(1, 2, 3, 4, 5, 6))
console.log(sumar2() )

/************ "Desestructuracion" ***************/

/** Funcion qeu recibe un objeto con las propiedades "x" y "x"
 * Ejemplo: {x:10, y:20}
 * y que muestre el valor de las propiedades 
 */

function mostrar1(objeto){
    console.log(`x: ${objeto.x}`)
    console.log(`y: ${objeto.y}`)   
}

// Funcion que usa "desestructuracion"
function mostrar2({x:x, y:y}){
    console.log(`x: ${x}`)
    console.log(`y: ${y}`)   
}

/** Si una propiedad de un objetop tiene el mismo nombre
 * de propiedad que el valor de la misma, se puede dejar solamente
 * un solo elemento
 */
function mostrar2({x:x, y:y}){
    console.log(`x: ${x}`)
    console.log(`y: ${y}`)   
}

mostrar1({x:10, y:20})
mostrar2({x:10, y:20})