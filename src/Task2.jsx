// 21. Build a Simple Dashboard with cards and stats
export function Dashboard() {
  return (
    <div className="box">
      <h3>Dashboard</h3>
      <div className="card">Users: 100</div>
      <div className="card">Sales: 250</div>
      <div className="card">Visits: 500</div>
    </div>
  );
}

// 22. Create a Character Counter with max-limit warning
import { useState } from "react";
export function CharCounter() {
  const [text, setText] = useState("");
  const max = 20;
  return (
    <div className="box">
      <input value={text} onChange={e => setText(e.target.value)} />
      <p>{text.length}/{max} {text.length > max && <span style={{color:"red"}}>Limit exceeded!</span>}</p>
    </div>
  );
}

// 23. Build a File Upload UI with preview
export function FileUpload() {
  const [file, setFile] = useState(null);
  return (
    <div className="box">
      <input type="file" onChange={e => setFile(URL.createObjectURL(e.target.files[0]))} />
      {file && <img src={file} alt="preview" width="100" />}
    </div>
  );
}

// 24. Create a Checkbox list with “Select All” feature
export function CheckboxList() {
  const [checked, setChecked] = useState([]);
  const items = ["Apple","Banana","Orange"];
  const toggle = item => {
    setChecked(prev => prev.includes(item) ? prev.filter(i=>i!==item) : [...prev,item]);
  }
  const selectAll = () => setChecked(items);
  return (
    <div className="box">
      <button onClick={selectAll}>Select All</button>
      {items.map(i=>(
        <div key={i}>
          <input type="checkbox" checked={checked.includes(i)} onChange={()=>toggle(i)} />
          {i}
        </div>
      ))}
    </div>
  );
}

// 25. Build a Stepper Component (multi-step form UI)
export function Stepper() {
  const [step,setStep] = useState(1);
  return (
    <div className="box">
      <p>Step {step}</p>
      <button onClick={()=>setStep(s=>Math.max(1,s-1))}>Prev</button>
      <button onClick={()=>setStep(s=>s+1)}>Next</button>
    </div>
  );
}

// 26. Create a Currency Converter UI (static conversion rates)
export function CurrencyConverter() {
  const [usd,setUsd] = useState("");
  const rate = 82; // 1 USD = 82 INR
  return (
    <div className="box">
      <input type="number" value={usd} onChange={e=>setUsd(e.target.value)} placeholder="USD"/>
      <p>INR: {usd*rate}</p>
    </div>
  );
}

// 27. Build a Toggle Switch component (custom UI)
export function ToggleSwitch() {
  const [on,setOn] = useState(false);
  return (
    <div className="box">
      <label className="switch">
        <input type="checkbox" checked={on} onChange={()=>setOn(!on)} />
        <span className="slider"></span>
      </label>
      <p>{on ? "ON" : "OFF"}</p>
    </div>
  );
}

// 28. Create a List Sorting App (A–Z / Z–A)
export function SortList() {
  const [list,setList] = useState(["Banana","Apple","Orange"]);
  const sortAZ = () => setList([...list].sort());
  const sortZA = () => setList([...list].sort().reverse());
  return (
    <div className="box">
      <button onClick={sortAZ}>A-Z</button>
      <button onClick={sortZA}>Z-A</button>
      <ul>{list.map(i=><li key={i}>{i}</li>)}</ul>
    </div>
  );
}

// 29. Build a Simple Quiz App with score tracking
export function Quiz() {
  const questions = [
    {q:"2+2?",a:"4"},
    {q:"3+3?",a:"6"}
  ];
  const [index,setIndex] = useState(0);
  const [score,setScore] = useState(0);
  const [answer,setAnswer] = useState("");
  const submit = () => {
    if(answer === questions[index].a) setScore(s=>s+1);
    setAnswer("");
    setIndex(i=>i+1);
  }
  if(index >= questions.length) return <div className="box">Score: {score}</div>;
  return (
    <div className="box">
      <p>{questions[index].q}</p>
      <input value={answer} onChange={e=>setAnswer(e.target.value)} />
      <button onClick={submit}>Submit</button>
    </div>
  );
}

// 30. Create a Reusable Button component with variants
export function Button({variant="primary",children,onClick}) {
  return (
    <button className={variant} onClick={onClick}>{children}</button>
  );
}