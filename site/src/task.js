

class Task {
    static count = 0;

    /**
     * Создает экземпляр объекта Task
     * @param {string} task - Содержание задачи
     * @param {string} desc - Описание задачи
     * @param {boolean} isImportantly - Отметка Важно
     * @param {boolean} isDueDate - Отметка Запланировано
     * @param {Date} dueDate - Дата выполнения
     * @param {boolean} isCompleted - Отметка Выполнено
     */
    constructor(task, desc = "", isImportantly = false, isDueDate = false, dueDate = new Date(), isCompleted = false){
        this.id = Task.count++;
        this.task = task;
        this.description = desc;
        this.isImportantly = isImportantly;  
        this.hasDueDate = {
            isDueDate : isDueDate,
            dueDate : dueDate
        }
        this.isCompleted = isCompleted;
    }

    addTask() {
        const storedTasksStr = localStorage.getItem('tasks');
        
        const storedTasks = storedTasksStr ? JSON.parse(storedTasksStr) : [];
        storedTasks.push(this);
        localStorage.setItem('tasks', JSON.stringify(storedTasks));
        
    }
    

}


export default Task;