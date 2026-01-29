// 8. Form Validation
import { useState } from "react";


export default function FormValidation() {
const [name, setName] = useState("");
const [err, setErr] = useState("");


const submit = () => {
if (!name) setErr("Name required");
else setErr("Submitted!");
};


return (
<div className="box">
<input onChange={e => setName(e.target.value)} />
<button onClick={submit}>Submit</button>
<p>{err}</p>
</div>
);
}