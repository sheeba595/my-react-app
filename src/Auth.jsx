// 2. Login / Logout
import { useState } from "react";


export default function Auth() {
const [logged, setLogged] = useState(false);


return (
<div className="box">
{logged ? (
<>
<h3>Welcome User</h3>
<button onClick={() => setLogged(false)}>Logout</button>
</>
) : (
<button onClick={() => setLogged(true)}>Login</button>
)}
</div>
);
}