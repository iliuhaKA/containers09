import Task from "./task.js";
import {buttonDeleteEventHandler, starImportantlyEventHandler, triggerClick} from "./functions.js";
const tasks = 'tasks';

class MyStorage{
    /**
     * 
     * @param {Object} newTasks - Значение желательно передавать после изменения обьекта из функции getStorage
     */
    static update(newTasks) {
        localStorage.setItem(tasks, JSON.stringify(newTasks));
    }
    static getStorage(){
        let storedTasks = JSON.parse(localStorage.getItem(tasks)) || [];
        MyStorage.sortTasks(storedTasks);
        MyStorage.update(storedTasks);
        return storedTasks;
    }


    /**
     * 
     * @param {integer} id 
     * @param {string} task 
     * @param {string} description 
     * @param {boolean} isImportantly 
     * @param {boolean} isDueDate 
     * @param {Date} dueDate 
     * @param {boolean} isCompleted
     */
    static rewriteTask(id, task, description, isImportantly, isDueDate, dueDate, isCompleted){
        if(MyStorage.#isCorrectId(id))
            return;
        const isNotUndefinedArr = MyStorage.#isNotUndefined(arguments);
        if(!isNotUndefinedArr){
            console.log("Все параметры undefined");
            return;
        }
        
        if(isNotUndefinedArr[0])
            MyStorage.setTask_task(id, task);
        if(isNotUndefinedArr[1]){
            MyStorage.setTask_description(id, description);
        }
        if(isNotUndefinedArr[2]){
            MyStorage.setTask_isImportantly(id, isImportantly);
        }
        if(isNotUndefinedArr[3]){
            MyStorage.setTask_isDueDate(id, isDueDate);
        }
        if(isNotUndefinedArr[4]){
            MyStorage.setTask_dueDate(id, dueDate);
        }
        if(isNotUndefinedArr[5]){
            MyStorage.setTask_isCompleted(id, isCompleted);
        }

    }

    static sortTasks(tasks){
        tasks.sort((a, b) => {
            const getPriority = task => {
                if (task.isImportantly && !task.isCompleted) return 0;
                if (!task.isImportantly && !task.isCompleted) return 1;
                if (task.isImportantly && task.isCompleted) return 2;
                return 3; // !isImportantly && isCompleted
            };
        
            return getPriority(a) - getPriority(b);
        });
    }

    static #isCorrectId(id){
        if(!id || id<0){
            console.log("Wrong id");
            return false;
        }
        return true;
    }


    /**
     * Возращает массив, где проверяется от второго до последнего элементы params
     * false - параметр undefined
     * true - что либо другое
     * @param {Array} params - список аргументов для фукнций изменения
     */
    static #isNotUndefined(params){
        const isNotUndefinedArr =[];
        for(let i=1; i<params.length; i++){
            if(params[i]===undefined)
                isNotUndefinedArr[i]=false;
            else
                isNotUndefinedArr[i]=true;
        }
        if(!isNotUndefinedArr.reduce((acc, el)=> acc+ Number(el),0))
        {
            console.log("Все параметры undefined");
            return false;
        }
        return isNotUndefinedArr;
    }

    static setTask_task(id, task){
        if(!MyStorage.#isCorrectId(id))
            return;
        if(!MyStorage.#isNotUndefined(arguments))
            return;
        const storageTasks = MyStorage.getStorage();
        const taskObj = storageTasks.find(el => el.id == id);
        if (taskObj) {
            taskObj.task = task;
        }
        else{
            console.log("Id не найден.");
        }

        MyStorage.update(storageTasks);
    }

    static setTask_description(id, description){
        if(!MyStorage.#isCorrectId(id))
            return;
        if(!MyStorage.#isNotUndefined(arguments))
            return;
        const storageTasks = MyStorage.getStorage();
        const taskObj = storageTasks.find(el => el.id == id);
        if (taskObj) {
            taskObj.description = description;
        }
        else{
            console.log("Id не найден.");
        }
        MyStorage.update(storageTasks);
    }

    static setTask_isImportantly(id, isImportantly){
        if(!MyStorage.#isCorrectId(id))
            return;
        if(!MyStorage.#isNotUndefined(arguments))
            return;
        const storageTasks = MyStorage.getStorage();
        const taskObj = storageTasks.find(el => el.id == id);
        if (taskObj) {
            taskObj.isImportantly = isImportantly;
        }
        else{
            console.log("Id не найден.");
        }
        MyStorage.update(storageTasks);
    }

    static setTask_isDueDate(id, isDueDate){
        if(!MyStorage.#isCorrectId(id))
            return;
        if(!MyStorage.#isNotUndefined(arguments))
            return;
        const storageTasks = MyStorage.getStorage();
        const taskObj = storageTasks.find(el => el.id == id);
        if (taskObj) {
            taskObj.hasDueDate.isDueDate = isDueDate;
        }
        else{
            console.log("Id не найден.");
        }
        MyStorage.update(storageTasks);
    }

    static setTask_dueDate(id, dueDate){
        if(!MyStorage.#isCorrectId(id))
            return;
        if(!MyStorage.#isNotUndefined(arguments))
            return;
        const storageTasks = MyStorage.getStorage();
        const taskObj = storageTasks.find(el => el.id == id);
        if (taskObj) {
            taskObj.hasDueDate.dueDate = dueDate;
        }
        else{
            console.log("Id не найден.");
        }
        MyStorage.update(storageTasks);
    }
    
    static setTask_isCompleted(id, isCompleted){
        if(!MyStorage.#isCorrectId(id))
            return;
        if(!MyStorage.#isNotUndefined(arguments))
            return;
        const storageTasks = MyStorage.getStorage();
        const taskObj = storageTasks.find(el => el.id == id);
        if (taskObj) {
            taskObj.isCompleted = isCompleted;
        }
        else{
            console.log("Id не найден.");
        }
        MyStorage.update(storageTasks);
    }

    static deleteTask(id) {
        let newStoredTasks = MyStorage.getStorage().filter(task => task.id != id);
        MyStorage.update(newStoredTasks);
        console.log(newStoredTasks);
        triggerClick();
    }
}


export function loadTasksFromStorage(){
    const tasks = MyStorage.getStorage();
    Task.count = tasks.length;

    if(tasks){
        const template = document.getElementById("todo-template");
        for(let objTask of tasks){

            const clone = template.content.cloneNode(true);

            clone.querySelector('.todo-check').checked = objTask.isCompleted;
            objTask.isImportantly ? clone.querySelector('.btn-priority').classList.add("active") : clone.querySelector('.btn-priority').classList.remove("active");
            

            const taskElement = clone.querySelector('.todo-item'); 
            taskElement.dataset.id = objTask.id;

            const starBtnImportantly = clone.querySelector(".btn-priority");
            starBtnImportantly.addEventListener('click', (e) => starImportantlyEventHandler(e));

            const buttonDelete = clone.querySelector(".btn-delete");
            buttonDelete.addEventListener('click', (e) => buttonDeleteEventHandler(e));

            clone.querySelector('.todo-text').textContent = objTask.task;
            document.getElementById('task-list').appendChild(clone);
        }
    console.log(tasks);
    }
}

export default MyStorage;