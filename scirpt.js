 let lists = document.querySelector('.lists')
function run(){
  let input = document.querySelector('input').value;
    const li = document.createElement('li');
  li.className = 'task-item';

  // Create a wrapper div (optional but useful for styling)
  const taskDiv = document.createElement('div');
  taskDiv.className = 'task';

  // Create task text
  const taskPara = document.createElement('p');
  taskPara.className = 'para'
  taskPara.textContent = input;

  // Create delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';
// Create a complete button
const compbtn = document.createElement('button');
compbtn.textContent = 'complete'
compbtn.className ='compbtn'
  // Delete functionality
  deleteBtn.addEventListener('click', () => {
    li.remove(); // Removes the entire list item
  });

  // complete button functionality
  compbtn.addEventListener('click', function(){
    taskPara.style.textDecoration ='line-through'
  });
   taskDiv.appendChild(taskPara);
  taskDiv.appendChild(deleteBtn);
  taskDiv.appendChild(compbtn);
  li.appendChild(taskDiv);
  lists.appendChild(li);
}