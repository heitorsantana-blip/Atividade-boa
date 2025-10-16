function verificar(){
    let vetor = [11,22,33,44,66,88,100];
    let tam = vetor.length;
    for(let i=1;i<=tam;i++){
        if(vetor[i]%2==0){
            document.getElementById('texto').innerHTML += "<br>" + vetor[i];
        }
    }
}

let nome = [];
let email = [];

function cadastro(){
    let caixanome = document.getElementById('nome').value;
    let caixaemail = document.getElementById('email').value;

    if(caixanome.trim()==='' && caixaemail.trim()===''){
        alert("Caixas Vazias!");
    }
    else{
        alert("Conta Cadastrada");
        nome.push(caixanome);
        email.push(caixaemail);
        console.log(nome[0]);
        console.log(email[0]);
    }
}

function consulta(){

    let caixanome = document.getElementById('nome').value;
    let caixaemail = document.getElementById('email').value;

    let tamn = nome.length;
    let tame = email.length;
    
    let texto ="";

    for(let i=0; i<=tamn;i++){
        if(caixanome===nome[i]){
            texto += "Nome Consultado: "+ nome[i]+ "<br>";
        }
        if(caixaemail===email[i]){
            texto += "Email Consultado: "+ email[i]+ "<br>";
        }
    }

    document.getElementById('Consulta').innerHTML = texto;
}