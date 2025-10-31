const API = 'https://jsonplaceholder.typicode.com/users';

const lista = document.getElementById('lista');
const detalhes = document.getElementById('detalhes');
const inputBuscar = document.getElementById('inputBuscar');
const btnBuscar = document.getElementById('btnBuscar');
const btnReset = document.getElementById('btnReset');

let usuarios = [];

// Função para buscar usuários na API
async function carregarUsuarios() {
// Tratamento de erro na requisição em caso de erro na API
    try {
        const resposta = await fetch(API);
        const dados = await resposta.json();
        usuarios = dados;
        mostrarLista(usuarios);
    } catch (error) {
        console.error('Erro ao carregar usuários:', error);
        lista.innerHTML = '<p>Erro ao carregar usuários.</p>';
    }
}

carregarUsuarios();
function mostrarLista(array) {
// Ao carregar o HTML, a lista de usuários deve estar vazia, para então ser preenchida
    lista.innerHTML = '';
    // Percorrer o array de usuários e criar elementos para cada um
    array.map((usuario) => {
        const div = document.createElement('div');
        div.textContent = usuario.name;
        div.textContent = usuario.email;
        div.className = 'usuario';
        div.onclick = () => mostrarDetalhes(usuario);
        lista.appendChild(div);
    })
}

// Função para mostrar detalhes do usuário ao clicar no nome
btnBuscar.onclick = () => {
    const termo = inputBuscar.value.toLowerCase();
// Filtrar usuários pelo nome
    const filtrados = usuarios.filter((usuario) => usuario.name.toLowerCase().includes(termo));
    mostrarLista(filtrados);
}

// Função para mostrar detalhes do usuário
btnReset.onclick = () => {
    inputBuscar.value = '';
    mostrarLista(usuarios);
}

// Função para mostrar detalhes do usuário
function mostrarDetalhes(usuario) {
    // Exibir detalhes do usuário selecionado
    detalhes.innerHTML = `
    <h2>${usuario.name}</h2>
    <p>Email: ${usuario.email}</p>
    <p>Telefone: ${usuario.phone}</p>
    <p>Cidade: ${usuario.address.city}</p>
    `;
    lista.style.display = "none";
    inputBuscar.style.display = "none";
    btnBuscar.style.display = "none";
    btnReset.style.display = "none";
    document.getElementById("voltar").onclick = voltar;
}

function voltar() {
    detalhes.innerHTML = '';
    lista.style.display = "block";
    inputBuscar.style.display = "inline-block";
    btnBuscar.style.display = "inline";
    btnReset.style.display = "inline";
}