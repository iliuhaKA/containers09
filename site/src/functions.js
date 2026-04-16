import MyStorage, { loadTasksFromStorage } from "./storage.js";
import Task from "./task.js";
//HANDLERS
export function checkboxEventHandler(e) {
    if (e.target.classList.contains('todo-check')) {
        const isChecked = e.target.checked;
        console.log(isChecked)
        const task = e.target.parentElement.parentElement;

        console.log(task.dataset.id);
        MyStorage.setTask_isCompleted(task.dataset.id, isChecked);

        triggerClick();
    }
}

export function starImportantlyEventHandler(e){

    if(e.target.classList.contains("btn-priority")) {
        const task = e.target.parentElement.parentElement;
        const tasks = MyStorage.getStorage();
        if(tasks){
            for(let objTask of tasks){
                if(task.dataset.id == objTask.id){
                    objTask.isImportantly = !objTask.isImportantly;
                    objTask.isImportantly ? e.target.classList.add("active") : e.target.classList.remove("active");
                }
            }
        }
        console.log(tasks);
        MyStorage.update(tasks);

        let current_button = document.querySelector(".filter.selected-filter");
        if (current_button) {
            current_button.dispatchEvent(new Event("click"));
        }
    }
}

export function buttonDeleteEventHandler(e) {
    const delete_id = e.target.parentElement.parentElement.dataset.id;
    MyStorage.deleteTask(delete_id);
}

export function buttonActiveEventHandler(filterActive) {

    changeVisualChoiseForFilterButtons(filterActive);

    refresh("active");
}


export function buttonCompletedEventHandler(filterComplited) {

    changeVisualChoiseForFilterButtons(filterComplited);

    refresh("completed");
}


export function buttonImportantEventHandler(filterImportant) {
    changeVisualChoiseForFilterButtons(filterImportant);

    refresh("important");
}




//FUNCTIONS


/**
 * 
 * @param {HTMLElement} element - Выбранный элемент(all, active, completed, important)
 */
export function changeVisualChoiseForFilterButtons(element){
    document.querySelectorAll(".filter").forEach(el => {
        el.classList.remove("selected-filter");
    }); 
    element.classList.add('selected-filter');
}

export function clearTaskList(){
    const tasks = document.querySelectorAll('.todo-item');
        for (let i = 0; i < tasks.length; i++) {
            tasks[i].remove();
        }
}

export function refresh(choice = "all") {
    clearTaskList();

    const storedTasks = MyStorage.getStorage();

    const template = document.getElementById("todo-template");

    switch (choice) {
        case "all": 
            loadTasksFromStorage();  
            break;
        
        case "active":    
            for(let objTask of storedTasks){
        
                if(!objTask.isCompleted){
                    const clone = template.content.cloneNode(true);
                    
                    const taskElement = clone.querySelector('.todo-item'); 
                    taskElement.dataset.id = objTask.id;
                    
                    const starBtnImportantly = clone.querySelector(".btn-priority");
                    starBtnImportantly.addEventListener('click', (e) => starImportantlyEventHandler(e));

                    const buttonDelete = clone.querySelector(".btn-delete");
                    buttonDelete.addEventListener('click', (e) => buttonDeleteEventHandler(e));

                    objTask.isImportantly ? clone.querySelector('.btn-priority').classList.add("active") : clone.querySelector('.btn-priority').classList.remove("active");

                    clone.querySelector('.todo-text').textContent = objTask.task;
                    document.getElementById('task-list').appendChild(clone);
                }
            }
            break;
        
        case "completed":
            for(let objTask of storedTasks){
                if(objTask.isCompleted){
                const clone = template.content.cloneNode(true);
        
                const taskElement = clone.querySelector('.todo-item'); 
                taskElement.dataset.id = objTask.id;
        
                const starBtnImportantly = clone.querySelector(".btn-priority");
                starBtnImportantly.addEventListener('click', (e) => starImportantlyEventHandler(e));

                const buttonDelete = clone.querySelector(".btn-delete");
                buttonDelete.addEventListener('click', (e) => buttonDeleteEventHandler(e));

                objTask.isImportantly ? clone.querySelector('.btn-priority').classList.add("active") : clone.querySelector('.btn-priority').classList.remove("active");

                clone.querySelector('.todo-check').checked = objTask.isCompleted;
                clone.querySelector('.todo-text').textContent = objTask.task;
                document.getElementById('task-list').appendChild(clone);
                }
            }
            break;
        
        case "important":
            for(let objTask of storedTasks){
        
                if(objTask.isImportantly){
                    const clone = template.content.cloneNode(true);
                    
                    const taskElement = clone.querySelector('.todo-item'); 
                    taskElement.dataset.id = objTask.id;
                    
                    const starBtnImportantly = clone.querySelector(".btn-priority");
                    starBtnImportantly.addEventListener('click', (e) => starImportantlyEventHandler(e));

                    const buttonDelete = clone.querySelector(".btn-delete");
                    buttonDelete.addEventListener('click', (e) => buttonDeleteEventHandler(e));

                    objTask.isImportantly ? clone.querySelector('.btn-priority').classList.add("active") : clone.querySelector('.btn-priority').classList.remove("active");

                    clone.querySelector('.todo-check').checked = objTask.isCompleted;
                    clone.querySelector('.todo-text').textContent = objTask.task;
                    document.getElementById('task-list').appendChild(clone);
                }
            }

            break;
    }

}

export function triggerClick() {
    let current_button = document.querySelector(".filter.selected-filter");
    if (current_button) {
        current_button.dispatchEvent(new Event("click"));
    }
}


