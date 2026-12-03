import { useState } from "react";
export default function Itemdetail({ item, Increase, Decrease}){
    const [quantity, setQuantity] = useState(1);
    return(
        <div className="d-flex flex-row justify-content-between align-items-center p-2">
            <div className="d-flex flex-row gap-3 align-items-center" style={{ width: "220px", flexShrink: 0 }}>
                <img 
                    src={item.image} 
                    alt={item.name} 
                    style={{ width: "75px", height: "75px", objectFit: "cover"}}
                    className="rounded-3"
                />
                <div className="d-flex flex-column justify-items-center gap-2">
                    <h3 className="fs-5 fw-bold mb-0" style={{ whiteSpace: "nowrap" }}>{item.name}</h3>
                    <h3 className="fs-5 mb-0" style={{ whiteSpace: "nowrap" }}>Rp.{item.price}</h3>
                </div>
            </div>
            <div className="d-flex align-items-center justify-content-center" style={{ width: "150px", flexShrink: 0 }}>
               <div className="d-inline-flex align-items-center qty-stepper">
                <button
                    type="button" className="qty-btn qty-btn-left"onClick={() => Decrease(item.id)} aria-label="Kurangi jumlah">
                    -
                </button>
                <span className="qty-value">
                    {item.quantity}
                </span>
                <button
                    type="button" className="qty-btn qty-btn-right" onClick={() => Increase(item.id)} aria-label="Tambah jumlah">
                    +
                </button>
                </div>
            </div>
            <span className="fs-3 fw-bold mb-0">Rp.{Number(item.price) * item.quantity}</span>
        </div>
    );
}