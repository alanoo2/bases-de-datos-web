/******************* String ***************************************/

let nombre = "Juan";

let saludo2 = `Hola, ${nombre}`;

let p1 = 123.45;
let precioTotal = `pRECIO Total es ${(p1 * 1.16).toFixed(2)}`;
console.log(precioTotal);
console.log(typeof str);

// segundo caracter del contenido
console.log(nombre.charAt(1));
// concatenar
console.log(saludo2.concat(", esté es tu ", precioTotal));
//remplazar
console.log(saludo2.replace("a", "i"));
// mayusculas
console.log(saludo2.toUpperCase());
// a minusculas
console.log(saludo2.toLowerCase());
// convertir str a int
let dos = "2";
let str_2 = parseInt(dos);
console.log(typeof str_2);
console.log(typeof dos);

let a = "hola";

a = "Hombre";

console.log(a.length);

/*********************************** Boolean *************************/

let num1 = 0.0
x = "" // falso
x = " " // verdadero
x = 1.0 // verdadero
x = NaN // f
x = null  // f
x = undefined  // f
x = -0  // f
x = false  // f
x = "0" // verdadero
x = [] // verdadero

if (x){
    console.log("Verdadero")
} else {
    console.log("Falso") 
}

// Convertir valro a Boolean
// cualquier otro tipo de dato
console.log(Boolean("") ) // false
console.log(!!"") // doble negacion

/******************** NULL Y UNDEFINED *************/
let as 
let al 
console.log(al)
console.log(typeof al)

// Null se utiliza como valor de una variable de objeto
// para indicar que no se esta haciendo referencia
// en ese momento a ningun objeto
let let2 = null
console.log(typeof let2) 


/************* Symbol  **************/

let symbol = Symbol("a")
let symbol2 = Symbol('a')
console.log(symbol)
console.log(symbol2)


/*************  Conversion de tipos de datos  **************/

console.log(3 * "")
console.log(3 * "2")
console.log(3 + "2") // concatenacion
console.log(3 * 2 + !!"1") // adicion y concat
console.log("1" + 2 + 3) // Dos concat. Esto porque primero toma el tipo de valor de String
console.log("1" + (2+3));;;;;;;;;;;;;;;;;;;;;;;;
console.log(3 * ("uno")) // Not a Number (NaN)
console.log(3 * {})
console.log(3 * [])
console.log(3 * [5])
console.log(3 * ["uno"])
console.log(3 * ["2"])

/*************** Operadores Lógicos **************/ 
let v1 = 4
let v2 = 6
let v3 = 8
let v4 = 10

// Ya no se evalua el cuarto termino, porque el
// tercero hace falsa toda la comparacion
console.log(v1<6 && v2<v3 && v4<v3 && v3<v4)

let tern = v1 < v2 ? 5 : 10
console.log(tern)

let v5 = ""
let v6 = "1"
let v7 = []
// Regresa el primer valor "false"
// cuando es falsa la expresion
console.log(v5 && v6 && v7)
console.log(v6 && v5 && v7)
// Regresa el ultimo valor "true"
// cuando es verdadera la expresion
console.log(v6 && v7)

// Regresa el primer valor verdadero encontrado
console.log(v5 || v6)
console.log(v7 || v6)
console.log(v6 || v7)

let v8 = NaN
// Cuando la expresion es falsa (o "falsey"),
// regresa el ultimo valor falso (o "falsey")
console.log(v5 || v8)


/******* OperadOREs D e COMpArACcion */
console.log(7 < "8")

// Comparacion no esctricta (se comparan los valores 
// sin importar el tipo de datos)
console.log(5 == "5")
console.log(5 != "5")

// Comparacion estricta (se comparan valores que deben
// ser del mismo tipo de dato)
console.log(5 === "5")
console.log(5 === 5.0)
console.log(5 !== "5")

