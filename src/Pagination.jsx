// 7. Pagination
import { useState } from "react";


export default function Pagination() {
const items = Array.from({ length: 20 }, (_, i) => i + 1);
const [page, setPage] = useState(0);
const size = 5;


return (
<div className="box">
{items.slice(page * size, page * size + size).map(i => <p key={i}>{i}</p>)}
<button onClick={() => setPage(p => Math.max(p - 1, 0))}>Prev</button>
<button onClick={() => setPage(p => p + 1)}>Next</button>
</div>
);
}