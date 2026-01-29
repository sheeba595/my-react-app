// 11. Shopping Cart
 
import { useState, useEffect } from "react";

export  function ShoppingCart() {
const items = ["Apple", "Banana", "Orange"];
const [cart, setCart] = useState([]);


const add = item => setCart([...cart, item]);
const remove = index => setCart(cart.filter((_, i) => i !== index));


return (
<div className="box">
<h3>Products</h3>
{items.map(i => <button key={i} onClick={() => add(i)}>{i}</button>)}
<h4>Cart</h4>
{cart.map((c, i) => (
<p key={i}>{c} <button onClick={() => remove(i)}>X</button></p>
))}
</div>
);
}

// 12. Password Strength Checker



export  function PasswordStrength() {
const [pwd, setPwd] = useState("");


const strength = pwd.length < 6 ? "Weak" : pwd.length < 10 ? "Medium" : "Strong";


return (
<div className="box">
<input type="password" onChange={e => setPwd(e.target.value)} />
<p>{strength}</p>
</div>
);
}

// 13. Timer App



export  function Timer() {
const [time, setTime] = useState(0);
const [run, setRun] = useState(false);


useEffect(() => {
if (!run) return;
const id = setInterval(() => setTime(t => t + 1), 1000);
return () => clearInterval(id);
}, [run]);


return (
<div className="box">
<h3>{time}s</h3>
<button onClick={() => setRun(true)}>Start</button>
<button onClick={() => setRun(false)}>Pause</button>
<button onClick={() => { setRun(false); setTime(0); }}>Reset</button>
</div>
);
}

// 14. Accordion



export  function Accordion() {
const [open, setOpen] = useState(null);
const faqs = ["What is React?", "What is State?"];


return (
<div className="box">
{faqs.map((q, i) => (
<div key={i}>
<h4 onClick={() => setOpen(open === i ? null : i)}>{q}</h4>
{open === i && <p>Answer here</p>}
</div>
))}
</div>
);
}

// 15. Dependent Dropdown



export  function DependentDropdown() {
const data = { India: ["Delhi", "Mumbai"], USA: ["NY", "LA"] };
const [country, setCountry] = useState("");


return (
<div className="box">
<select onChange={e => setCountry(e.target.value)}>
<option value="">Select Country</option>
{Object.keys(data).map(c => <option key={c}>{c}</option>)}
</select>
<select>
{data[country]?.map(city => <option key={city}>{city}</option>)}
</select>
</div>
);
}

// 16. Reusable Input
export  function InputField({ label, error, ...props }) {
return (
<div className="box">
<label>{label}</label>
<input {...props} />
{error && <p className="error">{error}</p>}
</div>
);
}

// 17. Notification



export  function Notification() {
const [msg, setMsg] = useState("");


const notify = () => {
setMsg("Saved Successfully");
setTimeout(() => setMsg(""), 2000);
};


return (
<div className="box">
<button onClick={notify}>Notify</button>
{msg && <div className="alert">{msg}</div>}
</div>
);
}

// 18. Controlled Form



export  function ControlledForm() {
const [form, setForm] = useState({ name: "", email: "" });


return (
<div className="box">
<input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
<input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
<p>{JSON.stringify(form)}</p>
</div>
);
}

// 19. Highlight Search



export  function HighlightSearch() {
const [q, setQ] = useState("");
const text = "React makes UI easy";


return (
<div className="box">
<input onChange={e => setQ(e.target.value)} />
<p>
{text.split(new RegExp(`(${q})`, "gi")).map((p, i) =>
p.toLowerCase() === q.toLowerCase() ? <mark key={i}>{p}</mark> : p
)}
</p>
</div>
);
}

// 20. Sidebar Toggle



export  function Sidebar() {
const [open, setOpen] = useState(true);


return (
<div className="layout">
<div className={open ? "sidebar" : "sidebar collapsed"}>Menu</div>
<button onClick={() => setOpen(!open)}>Toggle</button>
</div>
);
}