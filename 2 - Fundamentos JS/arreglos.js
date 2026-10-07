
// Crear algunos arreglps como literales de arreglo
let a1 = [] // areglo vacío
console.log(a1)
// a1.


let a2 = [1, 2, 3]
// Un arreglo puiede contener valores de cualquier
// tipo de dato ( primitivo o no primitivo )
let a3 = [12, "hola", true, ["adios", undefined,[1]], {} ]
console.log(a1.length)
console.log(a2.length)
console.log(a3.length)
// Primer elemento de a3
console.log(a3[0])
// Ultimo elemento de a3
console.log(a3[a3.length-1])
console.log(a3[3][2][0])

let a4 = ['a', "b", "c"]
let a5 = [1, , 3]
console.log(a5)
console.log(a5.length)

let a6 = [,,] // La ultima coma no cuenta
console.log(a6.length)

// Los arreglos pueden tener expresiones
let a7 = [1+2, 3+4, 5*6]
console.log(a7)

/******************** Operador Spread(...) ***********/
let a8 = ["a", ...a7, "z", ...a5]
console.log(a8)

// Forma incorrecta de copiar arreglos
let a9 = a8 // copia de las referencias al arreglo
console.log(a8)
console.log(a9)
a9[0] = "A"
console.log(a8)
console.log(a9)

// Una forma corecta de copiar arreglos
let a10 = [...a8]
console.log(a8)
console.log(a10)
a10[0] = "Lola"
console.log(a8)
console.log(a10)

let s1 = "Bienvenidos"
let a11 = [...s1]
console.log(a11)

/***************** Creacion de arreglos con el objeto Array ***************/
// Las variables de objeto ( como los arreglos ) se
// declaran normalmente como constantes para evitar
// que se puede cambiar la referencia a ellos. El
// que uan variable de arreglo se defina como constante
// no impide que el objeto pueda ser alterado

const a12 = new Array()
// Agregar un nuevo elemento al arreglo
a12[0] = 123
a12[4] = "Hola"
console.log(a12)
// Crear arreglo con 10 elementos
const a13 = new Array(10)
console.log(a13)
// Crear arreglo con valores
const a14 = new Array("Hola", true, 12, null)
console.log(a14)


