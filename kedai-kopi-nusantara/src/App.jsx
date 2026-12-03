import React, { useEffect, useState } from "react";
import './index.css'
import Navbar from "./Component/Navbar";
import Itemdetail from "./Component/Itemdetail";
import Form from "./Component/Form";
export default function App(){
  const category = ["All", "Coffee", "Non-Coffee", "Snacks"];
  const [selected, setSelected] = useState("");
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [total_cart, setTotal_cart] = useState(0);
  const handlecart = (item) => {
    setCart((prevCart) => {
      const exist_index = prevCart.findIndex((cart_item) => cart_item.id === item.id);

      if(exist_index !== -1) {
          return prevCart.map((cart_item, idx) => (
            idx === exist_index ? {...cart_item, quantity: cart_item.quantity + 1} : cart_item
          ));
      }
      return [...prevCart, {...item, quantity: 1}];
    });
  } 
  const handleupdate = (item, selisih) => {
    setCart((prevCart) => 
      prevCart.map((item) => item.id === id ? {...item, quantity: item.quantity + selisih} : item)
    .filter((item) => item.quantity > 0)
    );
  };

  const handle_increase = (id) => {
    setCart((prev) => prev.map((item) => 
      item.id === id ? {...item, quantity: item.quantity + 1} : item)
    );
  };

  const handle_decrease = (id) => {
    setCart((prev) => prev.map((item) => 
      item.id === id ? {...item, quantity: item.quantity - 1} : item)
      .filter((item) => item.quantity > 0)
    );
  };

  const handle_remove = (id) => {
    setCart((prev) => prev.filter((item) => item.id != id));
  };
    
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity, 0
  )

  const total_items = cart.reduce
  useEffect(() => {
      fetch("/menu.json")
        .then((res) => {
          if (!res.ok) throw new Error("Gagal memuat menu");
          return res.json();
        })
        .then((data) => setMenu(data))
  }, []);

  const total_item = cart.reduce((sum, item) => sum + item.quantity, 0);

  return(
    <body className="bg-body-bg p-4 gap-4">
      <Navbar total_item={total_item}/>
      <div className="d-flex flex-rows gap-3">
        <div className="d-flex flex-column gap-2 py-3 col-12 col-xl-7">
          <h2 className="border-4 border-primary border-bottom fs-1 fw-bold" style={{width: "fit-content"}}>Menu</h2>
          <div className="d-flex gap-3" style={{width: "60%"}}>
            {category.map((cat) => (
              <button 
                style={{width: "330px", height: "50px"}} 
                className={`btn rounded-3 px-3 ${selected === cat ? "btn-light border-primary" : "btn-primary"}`} 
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
          <div className="d-flex flex-column">
            <div className="d-flex flex-row bg-primary w-100 p-3 rounded-2 rounded-bottom-0 gap-3">
              <svg style={{ width: 45, height: 45, fill: "#ffffff" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z"/>
              </svg>
              <h2 className="text-light">Shopping Cart</h2>
            </div>
            <div className="d-flex flex-column gap-2 bg-light p-2">
              <div className="d-flex flex-column gap-2 pe-1" style={{ height: "300px", overflowY: "auto", overflowX: "hidden" }}>
              {cart.map((item) => (
                <Itemdetail
                  key={item.id} item={item}
                  Increase = {handle_increase} Decrease = {handle_decrease}
                  Remove = {handle_remove}
                />
              ))}
              </div>
              <hr className="border border-primary border-2 opacity-75 my-2" />              
              <div className="d-flex flex-row-reverse p-2 gap-2">
                <span className="bg-secondary fs-5 fw-bold">Rp.{total}</span>
                <span className="fs-5 fw-bold">Total :</span>
              </div>
              <hr className="border border-primary border-2 opacity-75 my-2" />              
              <Form />
            </div>
          </div>
        </div>
      </div>
    </body>
  );
}