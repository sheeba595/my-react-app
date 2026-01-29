
import { useState, useEffect } from "react";


// 41. Build a Notes App using localStorage
export function NotesApp() {
  const [note,setNote] = useState("");
  const [notes,setNotes] = useState(() => JSON.parse(localStorage.getItem("notes") || "[]"));
  
  const addNote = () => {
    if(!note) return;
    const updated = [...notes,note];
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
    setNote("");
  };
  
  return (
    <div className="box">
      <input value={note} onChange={e=>setNote(e.target.value)} placeholder="Add note" />
      <button onClick={addNote}>Add</button>
      <ul>{notes.map((n,i)=><li key={i}>{n}</li>)}</ul>
    </div>
  );
}

// 42. Create a Simple Authentication UI (mock user)
export function SimpleAuth() {
  const [user,setUser] = useState(null);
  const login = ()=>setUser({name:"Demo User"});
  const logout = ()=>setUser(null);
  
  return (
    <div className="box">
      {user ? (
        <>
          <p>Welcome {user.name}</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
}

// 43. Build a Toggleable Password Input component
export function PasswordToggle() {
  const [show,setShow] = useState(false);
  const [pwd,setPwd] = useState("");
  return (
    <div className="box">
      <input type={show ? "text":"password"} value={pwd} onChange={e=>setPwd(e.target.value)} />
      <button onClick={()=>setShow(s=>!s)}>{show?"Hide":"Show"}</button>
    </div>
  );
}

// 44. Create a Product Card layout using props
export function ProductCard({name,price}) {
  return (
    <div className="box">
      <h3>{name}</h3>
      <p>Price: ${price}</p>
    </div>
  );
}

// 45. Build a Search History feature
export function SearchHistory() {
  const [search,setSearch] = useState("");
  const [history,setHistory] = useState([]);
  const submit = () => {
    if(!search) return;
    setHistory([search,...history]);
    setSearch("");
  };
  return (
    <div className="box">
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..." />
      <button onClick={submit}>Search</button>
      <ul>{history.map((s,i)=><li key={i}>{s}</li>)}</ul>
    </div>
  );
}

// 46. Create a Reusable Modal Confirmation dialog
export function ModalConfirm({message,onConfirm,onCancel}) {
  const [open,setOpen] = useState(false);
  return (
    <div className="box">
      <button onClick={()=>setOpen(true)}>Open Modal</button>
      {open && (
        <div className="modal">
          <p>{message}</p>
          <button onClick={()=>{onConfirm(); setOpen(false)}}>Confirm</button>
          <button onClick={()=>{onCancel(); setOpen(false)}}>Cancel</button>
        </div>
      )}
    </div>
  );
}

// 47. Build a Text Formatter (uppercase, lowercase, clear)
export function TextFormatter() {
  const [text,setText] = useState("");
  return (
    <div className="box">
      <textarea value={text} onChange={e=>setText(e.target.value)} />
      <button onClick={()=>setText(text.toUpperCase())}>Uppercase</button>
      <button onClick={()=>setText(text.toLowerCase())}>Lowercase</button>
      <button onClick={()=>setText("")}>Clear</button>
    </div>
  );
}

// 48. Create a Color Picker mini app
export function ColorPicker() {
  const [color,setColor] = useState("#000000");
  return (
    <div className="box">
      <input type="color" value={color} onChange={e=>setColor(e.target.value)} />
      <p>Selected Color: <span style={{color}}>{color}</span></p>
    </div>
  );
}

// 49. Build a Simple Expense Tracker UI
export function ExpenseTracker() {
  const [amount,setAmount] = useState("");
  const [expenses,setExpenses] = useState([]);
  const add = ()=>{
    if(!amount) return;
    setExpenses([...expenses,amount]);
    setAmount("");
  };
  return (
    <div className="box">
      <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount" />
      <button onClick={add}>Add</button>
      <ul>{expenses.map((a,i)=><li key={i}>${a}</li>)}</ul>
    </div>
  );
}

// 50. Create a Mini App combining Form + List + Filter
export function FormListFilter() {
  const [item,setItem] = useState("");
  const [list,setList] = useState([]);
  const [filter,setFilter] = useState("");
  const add = ()=>{
    if(!item) return;
    setList([...list,item]);
    setItem("");
  };
  const filtered = list.filter(i=>i.toLowerCase().includes(filter.toLowerCase()));
  return (
    <div className="box">
      <input value={item} onChange={e=>setItem(e.target.value)} placeholder="Add item"/>
      <button onClick={add}>Add</button>
      <input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Filter..."/>
      <ul>{filtered.map((i,index)=><li key={index}>{i}</li>)}</ul>
    </div>
  );
}