// 3. Search Filter
import { useState } from "react";


export default function SearchList() {
const products = ["Apple", "Banana", "Orange", "Mango"];
const [q, setQ] = useState("");


return (
<div className="box">
<input onChange={e => setQ(e.target.value)} />
{products.filter(p => p.toLowerCase().includes(q.toLowerCase()))
.map(p => <p key={p}>{p}</p>)}
</div>
);
}