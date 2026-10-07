/**********************  Objetos  ***************************/

const direccion = {
    calle: 'Juarez',
    numero: 976,
    colonia: 'Moderna',
    ciudad: 'Guadalajara',
    estado: 'Jalisco',
    pais: 'Mexico' ,
    cp: '45130',
    casaHabitacion: false,
    coordenadas: {
        latitud: 178.5677,
        longitud: -34.4566
    },
    coloresFachada: ['Gris', 'Blanco'],
    'valor Comercial': 1000000,

    // Sobreescritura del metodo toString ( heredado del 
    // prototipo Object ) para regresar la direccion
    // completa como String
    toString: function() {
        return `${this.calle} ${this.numero}, ` +
                `Colonia ${this.colonia}, ${this.ciudad}, ` +
                `${this.estado}, ${this.pais}`
    },
    // Metodo para regresar textualmente las coordenadas de la direccion
    mostrarCoordenadas: function(){
        return `Coordenadas : longitud ${this.coordenadas.longitud}, latitud ${this.coordenadas.latitud}`
    },
    mostrarColores: function(){
        return `Colores de la fachada:  ${this.coloresFachada.join(' ')}`
    }
}

console.log(direccion.hasOwnProperty('pais'))

console.log(direccion.toString() )
console.log(direccion.mostrarCoordenadas() )
console.log(direccion.mostrarColores() )

// Obtener el valor de algunas de las propiedades
console.log(direccion.calle)
console.log(direccion.coloresFachada[1])
console.log(direccion.coordenadas.latitud)

// Agregar propiedad numeroMoradores con valor 50
direccion.numeroMoradores = 50
console.log(direccion.numeroMoradores)

// MOSTRAR valor comercial
// Forma incorrecta
// console.log(direccion.'valor Comercial')
//Forma correcta
console.log(direccion['valor Comercial'])
console.log(direccion['ciudad'])
console.log(direccion.ciudad)
console.log(direccion.colonia)
// Cambiar valor de propiedad
direccion.colonia = 'Centro'
console.log(direccion.colonia)

// Crear objeto con constructor de Object
const obj1 = new Object()
console.log(obj1)
// Agregar propiedades 
obj1.x = 10
obj1.y = 20
console.log(obj1)

// Crear objeto tipo Date
const fecha1 = new Date()
const months = [  "Enero", "Febrero", "Marzo", "Abril", 
  "Mayo", "Junio", "Julio", "Agosto", 
  "Septiembre", "Octubre", "Noviembre", "Diciembre"
]

console.log(fecha1)
console.log(fecha1.getMonth()) 
console.log(months[fecha1.getMonth()]  ) 
console.log(fecha1.getDay())


// 1. Obtener las llaves (keys) del objeto
const llaves = Object.keys(direccion)
console.log(llaves)
// 2. Obtener los valores (values) del objeto
const valores = Object.values(direccion)
console.log(valores )
// 3. Obtener las entradas (pares llave-valor)
const entradas = Object.entries(direccion)
console.log(entradas)

// Mostrar cada una de las llaves (con for tradicinal)
for(let i = 0 ; i < llaves.length ; i++){
    console.log(llaves[i])
}
// Mostrar con 'for/of'
for(let v of valores){
    console.log(v)
}

console.log('direccion' in direccion)
console.log('calle' in direccion)
console.log('toString' in direccion)
console.log('' in direccion)

// Iterar sobre las propiedades de direccion con 'for/in'
for(let p in direccion){
    console.log(p)
}


// Crear 2do objeto direccionm
const direccion2 = Object.create(direccion)
console.log(direccion2)


/*
class Direccion{
    let name = self

}*/

function obd(a, b){
    this.a = a
    this.b = b
}

const obd1 = new obd('hola', 'lola')
console.log(obd1)
