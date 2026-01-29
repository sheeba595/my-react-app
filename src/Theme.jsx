// 5. Theme Switcher
import { useEffect, useState } from "react";


export default function Theme() {
const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");


useEffect(() => {
localStorage.setItem("theme", dark ? "dark" : "light");
}, [dark]);


return (
<div className={dark ? "dark" : "light"}>
<button onClick={() => setDark(!dark)}>Toggle Theme</button>
</div>
);
}