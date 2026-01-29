import { useState, useEffect } from "react";
// 31. Build a Search + Filter combo app

export function SearchFilter() {
  const [search,setSearch] = useState("");
  const items = ["Apple","Banana","Orange"];
  const filtered = items.filter(i=>i.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="box">
      <input placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} />
      <ul>{filtered.map(i=><li key={i}>{i}</li>)}</ul>
    </div>
  );
}

// 32. Create a Data Table with hide/show columns
export function DataTable() {
  const data = [
    {name:"Alice",age:25,city:"NY"},
    {name:"Bob",age:30,city:"LA"},
  ];
  const [showAge,setShowAge] = useState(true);
  const [showCity,setShowCity] = useState(true);
  return (
    <div className="box">
      <button onClick={()=>setShowAge(s=>!s)}>Toggle Age</button>
      <button onClick={()=>setShowCity(s=>!s)}>Toggle City</button>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            {showAge && <th>Age</th>}
            {showCity && <th>City</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((d,i)=>(
            <tr key={i}>
              <td>{d.name}</td>
              {showAge && <td>{d.age}</td>}
              {showCity && <td>{d.city}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 33. Build a Countdown Timer for an event
export function Countdown() {
  const [time,setTime] = useState(10);
  useEffect(()=>{
    if(time<=0) return;
    const id = setTimeout(()=>setTime(t=>t-1),1000);
    return ()=>clearTimeout(id);
  },[time]);
  return <div className="box">Countdown: {time}</div>;
}

// 34. Create a Form Reset & Clear All functionality
export function ResetForm() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const reset = ()=>{ setName(""); setEmail(""); };
  return (
    <div className="box">
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button onClick={reset}>Reset</button>
    </div>
  );
}

// 35. Build a Like / Dislike component with counters
export function LikeDislike() {
  const [like,setLike] = useState(0);
  const [dislike,setDislike] = useState(0);
  return (
    <div className="box">
      <button onClick={()=>setLike(l=>l+1)}>Like ({like})</button>
      <button onClick={()=>setDislike(d=>d+1)}>Dislike ({dislike})</button>
    </div>
  );
}

// 36. Create a Loading Spinner shown during fake API call
export function Loader() {
  const [loading,setLoading] = useState(false);
  const fetchData = ()=>{
    setLoading(true);
    setTimeout(()=>setLoading(false),2000);
  };
  return (
    <div className="box">
      <button onClick={fetchData}>Fetch Data</button>
      {loading && <div className="spinner"></div>}
    </div>
  );
}

// 37. Build a Tooltip component reusable across UI
export function TooltipButton() {
  return (
    <div className="box">
      <button title="I am a tooltip">Hover me</button>
    </div>
  );
}

// 38. Create a Dynamic Breadcrumb navigation
export function Breadcrumb() {
  const path = ["Home","Products","Shoes"];
  return (
    <div className="box">
      {path.map((p,i)=><span key={i}>{p}{i<path.length-1?" > ":""}</span>)}
    </div>
  );
}

// 39. Build an Image Slider / Carousel
export function ImageSlider() {
  const images = [
    "https://via.placeholder.com/100x50?text=1",
    "https://via.placeholder.com/100x50?text=2",
    "https://via.placeholder.com/100x50?text=3"
  ];
  const [index,setIndex] = useState(0);
  return (
    <div className="box">
      <img src={images[index]} alt="slide" />
      <button onClick={()=>setIndex(i=>i>0?i-1:i)}>Prev</button>
      <button onClick={()=>setIndex(i=>i<images.length-1?i+1:i)}>Next</button>
    </div>
  );
}

// 40. Create a Responsive Navbar with toggle menu
export function Navbar() {
  const [open,setOpen] = useState(false);
  return (
    <div className="box">
      <button onClick={()=>setOpen(o=>!o)}>Menu</button>
      {open && <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>}
    </div>
  );
}