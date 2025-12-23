import React from "react";
import "./TaskList.css";

class TaskList extends React.Component {
    static tasks = [
        { id: 1, text: "Вивчити React" },
        { id: 2, text: "Зробити ДЗ" },
        { id: 3, text: "Закомітити в Git" },
    ];

    deleteTask = (id) => {
        TaskList.tasks = TaskList.tasks.filter(task => task.id !== id);
        this.forceUpdate(); // оновлення без state
    };

    render() {
        return (
            <div className="task-container">
                <h2>Список завдань</h2>
                <ul>
                    {TaskList.tasks.map(task => (
                        <li key={task.id}>
                            {task.text}
                            <button onClick={() => this.deleteTask(task.id)}>
                                Видалити
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }
}

export default TaskList;
