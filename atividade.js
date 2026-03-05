document.getElementById("cep").addEventListener("input", (evento)=> {
        const elemento = evento.target;
        const cepinformado = elemento.value;

        if (!(cepinformado.length === 8)) {
                return;
        }
        fetch(`https://viacep.com.br/ws/${cepinformado}/json/`)
                .then(response => response.json())
                .then(data => {
                        if (!(data.erro)) {
                                document.getElementById("bairro").value = data.bairro
                                document.getElementById("cidade").value = data.localidade
                                document.getElementById("logradouro").value = data.logradouro
                                document.getElementById("estado").value = data.uf
                        }

                        else {
                                alert("Cep não encontrado")
                        }
                })
                .catch(error => console.log("Cep não encontrado", error));





})

const botaoCadastro = document.getElementById("bt");



botaoCadastro.addEventListener("click", (evento) => {

evento.preventDefault()

const cep = document.getElementById("cep").value

const cidade = document.getElementById("cidade").value
const estado = document.getElementById("estado").value
const logradouro = document.getElementById("logradouro").value
const bairro = document.getElementById("bairro").value
const numero = document.getElementById("numero").value

localStorage.setItem("cep", cep)
localStorage.setItem("cidade", cidade)
localStorage.setItem("estado", estado)
localStorage.setItem("logradouro", logradouro)
localStorage.setItem("bairro", bairro)
localStorage.setItem("numero", numero)

document.getElementById("msg").textContent = "Cadastro Salvo!"

})

document.addEventListener("DOMContentLoaded", () => {

const cepSalvo = localStorage.getItem("cep")
const cidadeSalva = localStorage.getItem("cidade")      
const estadoSalvo = localStorage.getItem("estado")     
const logradouroSalvo = localStorage.getItem("logradouro")       
const bairroSalvo = localStorage.getItem("bairro")
const numeroSalvo = localStorage.getItem("numero")

document.getElementById("cep").value = cepSalvo
document.getElementById("cidade").value = cidadeSalva
document.getElementById("estado").value = estadoSalvo
document.getElementById("logradouro").value = logradouroSalvo
document.getElementById("bairro").value = bairroSalvo
document.getElementById("numero").value = numeroSalvo

})

