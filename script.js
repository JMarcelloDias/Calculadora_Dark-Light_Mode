const light = document.getElementById("light");
const dark = document.getElementById("dark");
const body = document.querySelector("body");
const header = document.querySelector("header")

function darkMode(){
    header.classList.remove("lightMode_header");
    body.classList.remove("lightMode_body");

    light.style.display = "block";
    dark.style.display = "none"

    header.classList.toggle("darkMode_header");
    body.classList.toggle("darkMode_body");
}

function ligthMode(){
    header.classList.remove("darkMode_header");
    body.classList.remove("darkMode_body");

    light.style.display = "none";
    dark.style.display = "block";

    header.classList.toggle("lightMode_header");
    body.classList.toggle("lightMode_body");
}

function soma(a,b){
    return a+b;
}

function subtracao(a,b){
    return a-b;
}

function multiplicacao(a,b){
    return a*b;
}

function divisao(a,b){
    return a/b
}


function calcular(){
    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);
    let op = parseInt(document.getElementById("op").value);
    let result = 0;
    const resultado = document.getElementById("resultado");
    console.log(op);
    switch(op){
        case 1:
            result = soma(n1,n2);
            break;
        case 2:
            result = subtracao(n1,n2);
            break;
        case 3:
            result = multiplicacao(n1,n2);
            break;
        case 4:
            result = divisao(n1,n2);
            break;
        case 5:
            result = n1.toString(2);
            break;
        case 6:
            result = 1;
            for(i=1;i<=n2;i++){
                result = result*n1
            }
            break;
        default:
            result = "Operação inválida"
    }

    resultado.innerHTML = result;

}