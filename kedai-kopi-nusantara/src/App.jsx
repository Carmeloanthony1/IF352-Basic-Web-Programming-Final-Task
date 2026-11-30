import React from "react";
import Navbar from "./Component/Navbar";
export default function App(){
  return(
    <body className="bg-body-bg p-4 gap-4">
      <div className="d-flex flex-column">
        <Navbar/>
        <div className="d-flex flex-column gap-2">
          <h2 className="border-4 border-secondary border-bottom" style={{width: "fit-content"}}>Menu</h2>
          <div className="d-flex gap-12" style={{width: "20%"}}>
            <button>All</button>
            <button>Coffe</button>
            <button>Non-Coffe</button>
            <button>Snacks</button>
          </div>
        </div>
      </div>
    </body>
  );
}