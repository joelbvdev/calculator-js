const docOp1 = document.getElementById("op1")

const docOperador = document.getElementById("operador")

const docOp2 = document.getElementById("op2")

const docBoton = document.getElementById("boton")

const pResultado = document.getElementById("resultado")

docBoton.addEventListener("click", calcular)

function calcular(){
    const operador = docOperador.value
    const op1 = parseFloat(docOp1.value)
    const op2 = parseFloat(docOp2.value)

    if((operador == "+" || operador == "-" || operador == "*" || operador == "/") && !isNaN(op1) && !isNaN(op2)){
        let resultado = op1 + op2
        switch(operador){
            case "+":
                resultado = op1 + op2
                break
            case "-":
                resultado = op1 - op2
                break
            case "*":
                resultado = op1 * op2
                break
            case "/":
                resultado = op1 / op2
                break
        }
        pResultado.style = "color:black"
        pResultado.innerText = " = " + resultado
    } else{
        pResultado.style = "color:red"
        pResultado.innerText = "Calculo Imposible"
    }
}