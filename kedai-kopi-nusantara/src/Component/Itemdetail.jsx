import { useState } from "react";
export default function Itemdetail({ item}){
    const [quantity, setQuantity] = useState(1);
    return(
        <div>
            <div>
                <h3>{item.name}</h3>
                <div>
                    <button>-</button>
                    <span>{quantity}</span>
                    <button>+</button>
                </div>
            </div>
            <span>{item.price * quantity}</span>
        </div>
    );
}