import React, { useEffect, useState } from "react";
import './index.css'
import Navbar from "./Component/Navbar";
export default function App(){
  const category = ["All", "Coffe", "Non-Coffe", "Snacks"];
  const [selected, setSelected] = useState("");
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  
  const handlecart = (item) => {
    setCart((prevCart) => {
      const exist_index = prevCart.findIndex((cart_item) => cart_item.id === item.id);

      if(exist_index !== -1) {
          return prevCart.map((cart_item, idx) => {
            idx === exist_index ? {...cart_item, quantity: cart_item.quantity + 1} : cart_item
          });
      }
      return [...prevCart, {...item, quantity: 1}];
    });
  } 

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
      <Navbar/>
      <div className="d-flex flex-rows gap-3">
        <div className="d-flex flex-column gap-2 py-3 col-12 col-xl-7">
          <h2 className="border-4 border-primary border-bottom fs-1 fw-bold" style={{width: "fit-content"}}>Menu</h2>
          <div className="d-flex gap-3" style={{width: "60%"}}>
            {category.map((cat) => (
              <button 
                style={{width: "330px", height: "50px"}} 
                className={`btn rounded-3 px-3 ${selected === cat ? "btn-light" : "btn-primary"}`} 
                onClick={() => {setSelected(cat)}}>{cat}
              </button>
            ))}
          </div>
          <div className="row mt-2 g-2">
            <div className="pe-2" style={{maxHeight: "70vh", overflowY: "auto", overflowX: "hidden"}}>
              <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 gy-4 gx-3">
                {menu.map((item) => (
                  <div key = {item.id} className="col">
                    <div className="card h-100 d-flex flex-column shadow-xl overflow-hidden">
                      <div style={{ height: "200px"}}>
                        <img className = "w-100 h-100 d-block" style={{objectFit: "cover"}} src={item.image} alt={item.name}/>
                      </div>
                      <div className="bg-primary text-white p-3 d-flex flex-column justify-content-between flex-grow-1">
                      <div className="mb-3">
                        <h3 className="fw-bold">{item.name}</h3>
                        <h4>{item.category}</h4>
                        <h3>{item.price}</h3>
                      </div>
                      <button onClick = {() => handlecart(item)} className="rounded-3" style={{width : "100%", height: "50px"}}>Add</button>
                    </div>
                    </div>
                  </div>
                ))}
              </div>
          </div>
          </div>
        </div>
        <div className="col-12 col-xl-5 p-3" style={{height: "100%"}}>
          <div className="border">
            <h2>Shopping Cart</h2>
          </div>
      </div>
      </div>
    </body>
  );
}