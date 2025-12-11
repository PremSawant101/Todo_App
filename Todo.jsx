import React, { useState } from 'react'
import './TodoStyle.css' 
import { Pencil, Trash2, Plus, Save } from "lucide-react";

function Todo() {
    const [name, setName] = useState('');
    const [tasks, setTasks] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    function addName(e) {
        setName(e.target.value);
    }

    function deleteTask(id) {
        const updated = tasks.filter((el, i) => i !== id);
        setTasks(updated);
    }

    function editTask(id) {
        setEditIndex(id);
        setName(tasks[id]);
    }

    function saveTask() {
        const updated = tasks.map((el, i) =>
            i === editIndex ? name : el
        );

        setTasks(updated);
        setEditIndex(null);
        setName("");
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (name.trim() === "") return;

        if (editIndex !== null) {
            saveTask();
        } else {
            setTasks([...tasks, name]);
        }

        setName('');
    }

    return (
        <div className="task-wrapper">
            <h2 className="task-heading">Todo App</h2>

            <form onSubmit={handleSubmit} className="task-form">
                <input 
                    type="text"
                    placeholder="Write your task..."
                    value={name}
                    onChange={addName}
                    className="task-input"
                />

                <button type="submit" className="task-btn task-add">
                    {editIndex !== null ? <Save size={18} /> : <Plus size={18} />}
                </button>
            </form>

            <div className="task-list">
                {tasks.map((el, i) => (
                    <div key={i} className="task-card">
                        <span className="task-text">{el}</span>

                        <div className="task-actions">
                            <button className="task-action-btn task-edit" onClick={() => editTask(i)}>
                                <Pencil size={18}/>
                            </button>

                            <button className="task-action-btn task-delete" onClick={() => deleteTask(i)}>
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Todo;
