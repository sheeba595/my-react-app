// 4. Counter with Undo / Redo
import { useState } from "react";


export default function CounterUndo() {
const [history, setHistory] = useState([0]);
const [index, setIndex] = useState(0);


const change = val => {
const newHist = history.slice(0, index + 1);
setHistory([...newHist, history[index] + val]);
setIndex(index + 1);
};


return (
<div className="box">
<h3>{history[index]}</h3>
<button onClick={() => change(1)}>+</button>
<button onClick={() => change(-1)}>-</button>
<button onClick={() => index > 0 && setIndex(index - 1)}>Undo</button>
<button onClick={() => index < history.length - 1 && setIndex(index + 1)}>Redo</button>
</div>
);
}