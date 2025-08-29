import { useEffect, useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>API Next.js de Tarefas</h1>
      <p>Acesse <code>/api/tasks</code> para ver ou adicionar tarefas.</p>
      <h2>Lista de Tarefas:</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.task} {task.done ? "✅" : "❌"}
          </li>
        ))}
      </ul>
    </div>
  );
}
