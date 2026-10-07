/*********** Metodos Iterativos ***************/
/*
 * .forEach()
 * .map()
 * .filter()
 * .find()
 * .findIndex()
 * .every()
 * .some()
 * .reduce()
 * .reduceRight()
 * 
 */

const num0 = [10, 20, 30, 40, 50]

// Desplegar cada valor
num0.forEach(function (valor){
    console.log(valor)
})

num0.forEach(v => {
    console.log(v)
})

// Sumar todos los valores de num0
let suma = 0
num0.forEach(v => {
    suma+=v
})
console.log(suma)

// Desplegar la multiplicacion del valor por el 
// indice en el arreglo de ese valor
num0.forEach((valor, indice) => {
    console.log(valor * indice)
})

// Multiplicar por 2 cada elemento del arreblo
// El parametro 'arreglo' apunta al mismo objeto
// que 'num0'
num0.forEach((valor, indice, arreglo) => {
    arreglo[indice] = valor*2
})
console.log(num0)

// El metodo regresa un arreglo con los valores
// modificados de acuerdo a la regla de la funcion
// pasada como parametro ("callback function")
// Crear un nuevo arreglo con los valores de num0
// divididos entre 2
const num0R = num0.map(x => x/2)
console.log(num0R)

const nom1 = ['Juan', 'Pedro', 'Ana', 'Luisa']
// Crear un arreglo nuevo con los nomnbres en mayusculas
const nom1May = nom1.map(x => x.toUpperCase())
console.log(nom1May)
// El map no modifica el arreglo original
console.log(nom1)

// Crear arreglo a partir de num0R con los
// valores que sean mayor o igual a 35
const num0R35 = num0R.filter(x => x >= 35)
console.log(num0R35)
// Crear un arreglo con los nombres de nom1 que 
// sean alfabeticamente mayores que empiecen con
// la letra 'K'
const nom1k = nom1.filter(x => x.at(0) == 'A')
console.log(nom1k)

// Encontrar el m=primer elemento de num0R que 
// sea mayor a 25
const primNumR0 = num0R.find(x => x > 25)
console.log(primNumR0)

// Encontrar el primer elemento de nom1 que
// sea alfabeticamente mayor que la letra 'M'
const primNom1 = nom1.find(x => x > 'M')
console.log(primNom1)

// Lo mismo pero con 'm'
const primNom1m = nom1.find(x => x > 'm')
console.log(primNom1m)

// Ahora encontrar los indices correspondientes
const primNom1Idx = nom1.findIndex(x => x > 'M')
console.log(primNom1Idx)
const primNom1mIdx = nom1.findIndex(x => x > 'm')
console.log(primNom1mIdx)

console.log(num0)
// Todos los elementos de num0 son mayores que 0?
let resp1 = num0.every(x => x > 0)
console.log(resp1)
// Todos los elementos son mayores que 30
let resp2 = num0.every(x => x > 30)
console.log(resp2)
// Hay ALMENOS un elemento que sea negativo?
let resp3 = num0.some(x => x > 30)
console.log(resp3)
// Hay ALMENOS un elemento que sea negativo?
let resp4 = num0.some(x => x < 0)
console.log(resp4)






/**************************** METODOS PARA APLANAR **************************************
 * .flat()
 * 
*/
let a = [1, [2, [3, [4]]]]
console.log(a.flat(1))
console.log(a.flat(2))
console.log(a.flat(3))
console.log(a.flat()) // si no se le pone nada se aplaca 1 nivel

/**************************** CONCAT ***************
 * .concat()
*/

const a2 = [1,2,3]
console.log(a2.concat(4,5))
console.log(a2) // arreglo orignal no se modifica










/*********************************************************************************************************************************** */
/********** Metodos de pilas y colas ***********/

const frutas = ["manzana", "pera", "mango", "fresa"]

// Añadir al FINAL del arreglo
let num1 = frutas.push("piña")
console.log(frutas)
// Numero de elelmntos del nuevo arreglo
console.log(num1)

// Eliminar ultimo elemento del arreglo
let ultimo = frutas.pop()
console.log(ultimo)
console.log(frutas)

// Cortar el primer elemento del arreglko
let primer = frutas.shift()
console.log(primer)
console.log(frutas)
// Agregar un elemento al inicio del arreglo 
let num2 = frutas.unshift("naranja")
console.log(frutas)
console.log(num2)

//Agregar al inicio y final
frutas.push('sandia', 'melón' )
console.log(frutas)
frutas.unshift("kiwi", 'mamey')
console.log(frutas)

frutas.push(['manzana'])
console.log(frutas)
frutas.push(...['platano', 'arandano'])
console.log(frutas)
frutas.unshift('f1', 'f2')
console.log(frutas)


/********** Metodos de busqueda **************/
console.log(frutas.includes("naranja") )
console.log(frutas.includes("manzana") )

console.log(frutas.indexOf("naranja") )
// busca a partir del indice 3
console.log(frutas.includes("naranja", 3))
frutas.push('naranja')
console.log(frutas)
// regresa el indice de la primera y ultima instancia encontrada
console.log(frutas.indexOf("naranja"))
console.log(frutas.lastIndexOf("naranja"))

frutas.unshift("kiwi")
console.log(frutas)
console.log(frutas.lastIndexOf("kiwi"))
console.log(frutas.lastIndexOf("kiwi", 2) )

// ORDERNAR ALFABETICAMENTE EL ARREGLO "frutas
frutas.sort()
console.log(frutas)
frutas.push('Kiwi')
frutas.sort()   
console.log(frutas)
frutas.push('frambuesa')
frutas.sort()
console.log(frutas)

// ordena alfabeticamente
const num4 = [10, 100, -1, 45, 403, -23, 99, 8, 66]
num4.sort()
console.log(num4)

// ordenar numericamente de manera ascendente
num4.sort(function(x,y) {
    if(x < y){
        return -1
    } else if(x > y) {
        return 1
    } else {
        return 0
    }
})
console.log(num4)

// ordenar numericamente de manera descendente
num4.sort((x,y) => {
    if(x > y){
        return -1
    } else if(x < y){
        return 1
    } 
    return 0
})
console.log(num4)

 // Ordenar numericamente de manera ascendente
num4.sort((x,y) => x-y)
console.log(num4)
 // Ordenar numericamente de manera descendente
num4.sort((x,y) => y-x)
console.log(num4)
/* Function used to determine the order of the elements. It is expected to return a negative value if the first argument is less than the second argument, zero if they're equal, and a positive value otherwise. If omitted, the elements are sorted in ascending, UTF-16 code unit order. */

frutas.push('Manzana')
console.log(frutas)
const frutas2 = frutas.flat()
console.log(frutas2)

// Ordenar alfabeticamente 'frutas2' sin importar
// mayusculas o minusculas
frutas2.sort((f1,f2) => {
    const f1min = f1.toLowerCase()
    const f2min = f2.toLowerCase()
    if (f1min < f2min){
        return -1
    } else if (f2min < f1min){
        return 1
    } return 0
})
console.log(frutas2)

// invierte el arreglo
frutas2.reverse()
console.log(frutas2)

const num5 = [-2, -23, 100, 0, 89, 78]
num5.reverse()
console.log(num5)

// .join()  separador que transforma un Array en String
console.log(num5.join())
console.log(num5.join('  - - - '))
console.log(num5)

const fecha = [21, 9, 2026]
const fechaStr = fecha.join('/')
console.log(fechaStr)

const saludo3 = 'Saludos'
// No se puede aplicar el metodo join de arreglos a un string 
// const s1 = saludo3.join()
// Se peude forzar aplicar un metodo de arreglo a un string

// con .call() se pasan como una lista
const saludos4 = Array.prototype.join.call(saludo3, ' ') 
console.log(saludos4)
// con .apply se pasan com un arreglo
const saludos5 = Array.prototype.join.apply(saludo3, [' '])
console.log(saludos5)


const arr1 = [1, 2, 3]
const arr2 = [1, 2, 3]

console.log(arr1 === arr2)






/******** Metodos para subarreglos *********/
const animales = ['perro', 'gato', 'perico', 'aguila']

// Eliminar perico
animales.splice(2, 1)
console.log(animales)
// Agregar "ratón" en la 2da posicion (indice 1)
animales.splice(1,0,"ratón")
console.log(animales)
// Reemplazar los dos primeros elementos por "jirafa"
// spice regresa un arreglo con los elementos eliminados
let elim = animales.splice(0, 2, "jirafa")
console.log(animales)
console.log(elim)

// .slice()
let felinos = animales.slice(1, 3)
console.log(felinos)
console.log(animales)

const num3 = Array(10)
console.log(num3)
num3.fill(0)
console.log(num3)
// segunda mitad del arreglo con unos 
num3.fill(1, 5)
console.log(num3)
// Poner valor de 2 en posiciones 3 y 5
num3.fill(2, 2, 5)
console.log(num3)

