import React from "react";
export default function Form(){
    return(
        <div>
            <h2>Form Pemesanan</h2>
            <div>
                <label>Nama Pemesan</label>
                <input type="text" placeholder="Masukan nama lengkap...."/>
            </div>
            <div>
                <label>No HP/WA</label>
                <input type="text" placeholder="08xxxxxxxx"/>
            </div>
            <div>
                <h3>Metode Pengambilan</h3>
                <button></button>
                <button></button>
                <button></button>
            </div>
        </div>
    );
}