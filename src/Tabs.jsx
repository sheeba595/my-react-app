// 9. Tabs
import { useState } from "react";


export default function Tabs() {
const [tab, setTab] = useState(0);
return (
<div className="box">
<button onClick={() => setTab(0)}>Tab 1</button>
<button onClick={() => setTab(1)}>Tab 2</button>
<p>{tab === 0 ? "Content One" : "Content Two"}</p>
</div>
);
}