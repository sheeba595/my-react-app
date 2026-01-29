// 10. Star Rating
import { useState } from "react";


export default function StarRating() {
const [rate, setRate] = useState(0);


return (
<div className="box">
{[1,2,3,4,5].map(n => (
<span key={n} onClick={() => setRate(n)} className={n <= rate ? "star active" : "star"}>★</span>
))}
</div>
);
}