import React, { useEffect, useState } from "react";
import './index.css'
import Navbar from "./Component/Navbar";
export default function App(){
  const category = ["All", "Coffe", "Non-Coffe", "Snacks"];
  const [selected, setSelected] = useState("");
  const [menu, setMenu] = useState([]);
  
  useEffect(() => {
      fetch("/menu.json")
        .then((res) => {
          if (!res.ok) throw new Error("Gagal memuat menu");
          return res.json();
        })
        .then((data) => setMenu(data))
  }, []);

  console.log(menu);

  return(
    <body className="bg-body-bg p-4 gap-4">
      <div className="d-flex flex-column gap-3">
        <Navbar/>
        <div className="d-flex flex-column gap-2">
          <h2 className="border-4 border-secondary border-bottom" style={{width: "fit-content"}}>Menu</h2>
          <div className="d-flex gap-3" style={{width: "40%"}}>
            {category.map((cat) => (
              <button 
                style={{width: "180px", height: "50px"}} 
                className={`btn rounded-3 px-3 ${selected === cat ? "btn-light" : "btn-primary"}`} 
                onClick={() => {setSelected(cat)}}>{cat}
              </button>
            ))}
          </div>
          {menu.map((menu) => (
            <div key = {menu.id} className="d-flex flex-wrap gap-3" style={{width : "250px"}}>
              <img src={menu.image} alt={menu.name}/>
            </div>
          ))}
        </div>
      </div>
    </body>
  );
}