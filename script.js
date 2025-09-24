const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');

// Add Task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = taskText;
  li.appendChild(span);

  // Edit Button
  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.classList.add('edit-btn');
  editBtn.onclick = () => editTask(li, span, editBtn);
  li.appendChild(editBtn);

  // Delete Button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.onclick = () => li.remove();
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
  taskInput.value = '';
}

// Edit Task
function editTask(li, span, editBtn) {
  if (editBtn.textContent === 'Edit') {
    const input = document.createElement('input');
    input.type = 'text';
    input.value = span.textContent;
    li.insertBefore(input, span);
    li.removeChild(span);

    editBtn.textContent = 'Save';
    editBtn.classList.remove('edit-btn');
    editBtn.classList.add('save-btn');

    editBtn.onclick = () => saveTask(li, input, editBtn);
  }
}

// Save Edited Task
function saveTask(li, input, editBtn) {
  const newSpan = document.createElement('span');
  newSpan.textContent = input.value;
  li.insertBefore(newSpan, input);
  li.removeChild(input);

  editBtn.textContent = 'Edit';
  editBtn.classList.remove('save-btn');
  editBtn.classList.add('edit-btn');

  editBtn.onclick = () => editTask(li, newSpan, editBtn);
}

// Search Tasks
searchInput.addEventListener('input', function () {
  const searchTerm = searchInput.value.toLowerCase();
  const tasks = taskList.getElementsByTagName('li');

  for (let task of tasks) {
    const text = task.textContent.toLowerCase();
    task.style.display = text.includes(searchTerm) ? '' : 'none';
  }
});
