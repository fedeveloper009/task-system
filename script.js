const btnAdicionar = document.querySelector('.add-task');
const btnLimpar = document.querySelector('.clear-tasks');
const inputTarefa = document.querySelector('#new-task');
const containerLista = document.querySelector('#task-list');


function adicionarTarefa() {
    const textoTarefa = inputTarefa.value;

    if (textoTarefa === "") {
        alert("Por favor, digite uma tarefa!");
        return;
    }

    
    const novaTarefa = document.createElement('p');
    novaTarefa.classList.add('task-item'); 
    novaTarefa.innerText = textoTarefa;

    
    novaTarefa.addEventListener('click', () => {
        novaTarefa.style.textDecoration = 'line-through';
        novaTarefa.style.opacity = '0.5';
    });

    
    containerLista.appendChild(novaTarefa);

    
    inputTarefa.value = "";
}


function limparTarefas() {
    containerLista.innerHTML = "<p>As tasks apareceram aqui</p>";
}


btnAdicionar.addEventListener('click', adicionarTarefa);
btnLimpar.addEventListener('click', limparTarefas);


inputTarefa.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        adicionarTarefa();
    }
});