import Task from "./src/task.js";
import {changeVisualChoiseForFilterButtons, clearTaskList, refresh, triggerClick} from "./src/functions.js"
import {checkboxEventHandler, buttonActiveEventHandler, buttonCompletedEventHandler, starImportantlyEventHandler, buttonImportantEventHandler} from "./src/functions.js"
import MyStorage, { loadTasksFromStorage } from "./src/storage.js";


//localStorage.removeItem('tasks');
loadTasksFromStorage();


const button = document.getElementById("add-task");
const input = document.getElementById("task-input");

input.addEventListener('keydown', (event) => {
    if (event.key === "Enter") {
        button.click();
    }
});


//ГЛАВНОЕ ДОБАВЛЕНИЕ ЗАПИСИ В LOCALSTORAGE 
button.addEventListener('click', () => {
    

    const template = document.getElementById("todo-template");
    const clone = template.content.cloneNode(true);
    
    
    //console.log(input.value);

    if(!input.value){
        input.animate(
        [
            { backgroundColor: 'white', color: 'black' },
            { backgroundColor: 'red', color: 'white' },
            { backgroundColor: 'white', color: 'black' }
        ],
        {
            duration: 2000,
            iterations: 1,
            easing: 'ease-in-out'
        })
    }
    else {
        let task = new Task(input.value);
        task.addTask();
        let current_button = document.querySelector(".filter.selected-filter");
        if (current_button.dataset.filter == "important") {
            MyStorage.setTask_isImportantly(task.id, true);
        }

        const taskElement = clone.querySelector('.todo-item'); 
        taskElement.dataset.id = task.id;

        const starBtnImportantly = clone.querySelector(".btn-priority");
        starBtnImportantly.addEventListener('click', (e) => starImportantlyEventHandler(e));

        clone.querySelector('.todo-text').textContent = task.task;
        document.getElementById('task-list').prepend(clone);

        input.value = "";
    }

    triggerClick();
});


const list = document.getElementById('task-list');
if(list)
    list.addEventListener('change' , checkboxEventHandler);


const filterAll = document.querySelector('[data-filter="all"]');
if(filterAll){
    filterAll.addEventListener('click', () => {
        changeVisualChoiseForFilterButtons(filterAll);

        refresh();
    })
}


const filterActive = document.querySelector('[data-filter="active"]');
if(filterActive)
    filterActive.addEventListener('click', () => buttonActiveEventHandler(filterActive));


const filterComplited = document.querySelector('[data-filter="completed"]');
if(filterComplited)
    filterComplited.addEventListener('click', () => buttonCompletedEventHandler(filterComplited));


const filterImportant = document.querySelector('[data-filter="important"]');
if(filterImportant)
    filterImportant.addEventListener('click', () => buttonImportantEventHandler(filterImportant));



