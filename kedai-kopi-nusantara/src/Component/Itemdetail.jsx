import { useState } from "react";
export default function Itemdetail({ item, Increase, Decrease}){
    const [quantity, setQuantity] = useState(1);
    return(
        <div className="d-flex flex-row justify-content-between align-items-center p-2">
            <div className="pe-2" style={{ width: "220px", flexShrink: 0 }}>
                <h3 className="fs-3 fw-bold mb-0" style={{ whiteSpace: "nowrap" }}>{item.name}</h3>
            </div>
            <div className="d-flex align-items-center justify-content-center" style={{ width: "110px", flexShrink: 0 }}>
                <button className="btn btn-sm border border-end-0 btn-primary" onClick={() => Decrease(item.id)}>-</button>
                <span 
                    className="border-top border-bottom border-secondary d-inline-flex align-items-center justify-content-center fw-semibold bg-white" 
                    style={{ width: "35px", height: "30px" }}>
                        {item.quantity}
                </span>                    
                <button className="btn btn-sm border border-start-0 btn-primary" onClick={() => Increase(item.id)}>+</button>
            </div>
            <span className="fs-3 fw-bold mb-0">{Number(item.price) * item.quantity}</span>
        </div>
    );
}