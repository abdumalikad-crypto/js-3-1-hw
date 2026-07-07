
let input = document.getElementById('input');
let btn = document.getElementById('btn');
let list = document.getElementById('list');

const todos = JSON.parse(localStorage.getItem('todos')) || [];
let editIndex = null;

function render() {
    list.innerHTML = ''; 

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        
          const text = document.createElement('span');
          text.textContent = todo;

        let editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.classList.add('btn-edit'); 

        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('btn-delete'); 

        deleteBtn.addEventListener('click', () => {
            todos.splice(index, 1); 
            localStorage.setItem('todos', JSON.stringify(todos)); 
            render(); 
        });
        
        li.appendChild(text);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}
render();
btn.addEventListener('click', () => {
    const value = input.value.trim(); 
    if (!value) return; 

    if (editIndex === null) {
        todos.push(value);
    } else {
        todos[editIndex] = value;
        editIndex = null; 
        btn.textContent = 'add'; 
    }

    localStorage.setItem('todos', JSON.stringify(todos)); 
    render(); 
    input.value = ''; 
});