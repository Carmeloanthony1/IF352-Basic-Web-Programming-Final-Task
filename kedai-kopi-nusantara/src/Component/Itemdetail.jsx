import { useState } from "react";
export default function Itemdetail({ item}){
    const [quantity, setQuantity] = useState(1);
    return(
        <div>
            <div>
                <h3>{menu.name}</h3>
                <div>
                    <button>-</button>
                    <span>{quantity}</span>
                    <button>+</button>
                </div>
            </div>
            <span>{menu.price * quantity}</span>
        </div>
    );
}