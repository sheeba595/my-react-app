// 1. Todo App
import { useState } from "react";


export default function TodoApp() {
const [text, setText] = useState("");
const [todos, setTodos] = useState([]);


const addTodo = () => {
if (!text.trim()) return;
setTodos([...todos, { id: Date.now(), text, done: false }]);
setText("");
};


const toggle = id =>
setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));


const remove = id => setTodos(todos.filter(t => t.id !== id));


return (
<div className="box">
<input value={text} onChange={e => setText(e.target.value)} />
<button onClick={addTodo}>Add</button>
{todos.map(t => (
<div key={t.id}>
<span onClick={() => toggle(t.id)} className={t.done ? "done" : ""}>{t.text}</span>
<button onClick={() => remove(t.id)}>X</button>
</div>
))}
</div>
);
}