// 1. Selecionar os elementos
const btnAdicionar = document.querySelector('.add-task');
const btnLimpar = document.querySelector('.clear-tasks');
const inputTarefa = document.querySelector('#new-task');
const containerLista = document.querySelector('#task-list');

// 2. Função para criar e mostrar a tarefa
function adicionarTarefa() {
    const textoTarefa = inputTarefa.value;

    if (textoTarefa === "") {
        alert("Por favor, digite uma tarefa!");
        return;
    }

    // Criar o elemento da tarefa (um parágrafo ou div)
    const novaTarefa = document.createElement('p');
    novaTarefa.classList.add('task-item'); // Você pode estilizar essa classe no CSS
    novaTarefa.innerText = textoTarefa;

    // Adicionar clique para "riscar" a tarefa (opcional)
    novaTarefa.addEventListener('click', () => {
        novaTarefa.style.textDecoration = 'line-through';
        novaTarefa.style.opacity = '0.5';
    });

    // Colocar dentro do container
    containerLista.appendChild(novaTarefa);

    // Limpar o campo de entrada
    inputTarefa.value = "";
}

// 3. Função para limpar tudo
function limparTarefas() {
    containerLista.innerHTML = "<p>As tasks apareceram aqui</p>";
}

// 4. Escutar os cliques nos botões
btnAdicionar.addEventListener('click', adicionarTarefa);
btnLimpar.addEventListener('click', limparTarefas);

// Bônus: Permitir adicionar apertando "Enter"
inputTarefa.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        adicionarTarefa();
    }
});



código com as anotações e explicações

code with anotatioons and explanations