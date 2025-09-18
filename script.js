const inputEl=document.getElementById('do');
const addEl = document.getElementById('add');
const tasksEl = document.getElementById('tasks');

addEl.addEventListener('click', ()=> {
   
    if (inputEl.value === ""){
        alert('Please Enter Task')
    }
    else {
 const li=document.createElement('li');
    const litext= document.createTextNode(inputEl.value)
    li.appendChild(litext);
    tasksEl.appendChild(li);
    inputEl.value="";
    }
})
