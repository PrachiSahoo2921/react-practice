import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [taskInput, setTaskInput] = useState("");
  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  const completedTasks = tasks.filter(task => task.completed).length;

  const progress = tasks.length === 0
    ? 0
    : (completedTasks / tasks.length) * 100;
  function addTask() {
  if (taskInput.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  setTasks([...tasks, { text: taskInput, completed: false }]);
  setTaskInput("");
}
function completeTask(index) {
  const updatedTasks = [...tasks];

  updatedTasks[index].completed = true;

  setTasks(updatedTasks);
}
function deleteTask(index) {
  const updatedTasks = tasks.filter((task, i) => i !== index);
  setTasks(updatedTasks);
}
  return (
    <div className="app">

      <header>
        <h1>Student Task Manager</h1>
        <p>Organise your studies and achieve your goals.</p>
      </header>

      <main>

        <section className="dashboard">
          <h2>Dashboard</h2>

          <div className="stats">
            <div className="progress-section">
              <h3>Task Progress: {Math.round(progress)}%</h3>

              <div className="progress-bar">
                <div
                   className="progress-fill"
                   style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
            <div className="card">
              <h3>Total Tasks</h3>
              <h2>{tasks.length}</h2>
            </div>

            <div className="card">
              <h3>Completed</h3>
              <h2>{tasks.filter(task => task.completed).length}</h2>
            </div>

            <div className="card">
              <h3>Pending</h3>
              <h2>{tasks.filter(task => !task.completed).length}</h2>
            </div>
          </div>
        </section>

        <section>
          <h2>My Tasks</h2>
          <input
            type="text"
            placeholder="Enter your task"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />

         <button onClick={addTask}>Add Task</button>
         <ul>
           {tasks.map((task, index) => (
             <li key={index}>
               <span style={{
                   textDecoration: task.completed ? "line-through" : "none",
                   color: task.completed ? "gray" : "black"
                }}>
                   {task.text}
                </span>
               {!task.completed && (
                 <button onClick={() => completeTask(index)}>
                    Complete
                 </button>
                )}
                <button onClick={() => deleteTask(index)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </section>

      </main>

    </div>
  );
}

export default App;