const formUser = document.querySelector("#cadastroUsuario")

if(formUser){

formUser.addEventListener("submit",function(e){

e.preventDefault()

let cpf=document.querySelector("#cpf").value.replace(/\D/g,"")

if(cpf.length!==11){

alert("CPF precisa ter 11 números")
return

}

alert("Usuário cadastrado com sucesso")

window.location.href="produto.html"

})

}

const formProduto=document.querySelector("#formProduto")

if(formProduto){

formProduto.addEventListener("submit",function(e){

e.preventDefault()

alert("Preparação cadastrada com sucesso")

})

}