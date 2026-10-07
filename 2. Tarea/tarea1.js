const fechaCapturada = document.getElementById("fecha")
const formulario = document.getElementById("formFecha")
const resultado = document.getElementById("resultado")


const evento = (fechaCapturada) => {
    formulario.addEventListener('submit', function(evento) {
    
        evento.preventDefault()
        
        const regexFecha = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/

        if (regexFecha.test(String(fechaCapturada.value))) {

            const months = [  "Enero", "Febrero", "Marzo", "Abril", 
                "Mayo", "Junio", "Julio", "Agosto", 
                "Septiembre", "Octubre", "Noviembre", "Diciembre"
            ]

            const d = Number(String(fechaCapturada.value)[0] +
                            String(fechaCapturada.value)[1]
                            )
            const m = Number(String(fechaCapturada.value)[3] +
                            String(fechaCapturada.value)[4]
                            )
            const y = Number(String(fechaCapturada.value)[6] +
                            String(fechaCapturada.value)[7] + 
                            String(fechaCapturada.value)[8] +
                            String(fechaCapturada.value)[9]
                        );
            console.log(typeof y)
            const fechaTexto = `La fecha es ${d} de ${months[m-1]} del ${y}`

            resultado.textContent = fechaTexto
            resultado.style.color = 'green'
            return fechaTexto
        } else {
            resultado.textContent = `Formato incorrecto. Intente denuevo`
            resultado.style.color = 'red'
            return null
        }

    })
}

