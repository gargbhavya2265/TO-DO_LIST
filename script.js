const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Add new task
addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }
  addTask(taskText);
  taskInput.value = '';
  taskInput.focus();
});

// Press Enter to add task
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});

function addTask(text) {
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = text;

  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'actions';

  // Done button
  const doneBtn = document.createElement('button');
  doneBtn.textContent = 'Done';
  doneBtn.className = 'done-btn';
  doneBtn.onclick = () => {
    li.classList.toggle('done');
  };

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.onclick = () => {
    taskList.removeChild(li);
  };

  actionsDiv.appendChild(doneBtn);
  actionsDiv.appendChild(delBtn);

  li.appendChild(span);
  li.appendChild(actionsDiv);

  taskList.appendChild(li);
}
