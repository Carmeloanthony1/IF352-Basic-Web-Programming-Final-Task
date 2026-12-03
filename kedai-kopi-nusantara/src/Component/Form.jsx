import React, { useState } from "react";

export default function Form({ onSubmitOrder, disabled = false }) {
  const [nama, setNama] = useState("");
  const [noHp, setNoHp] = useState("");
  const [metode, setMetode] = useState("Dine in");
  const [catatan, setCatatan] = useState("");

  const metodeOptions = ["Dine in", "Take Away", "Delivery"];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmitOrder) {
      onSubmitOrder({ nama, noHp, metode, catatan });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex flex-column gap-3 p-3">
      <h4 className="fw-bold mb-0">Form Pemesanan</h4>
      <div>
        <label className="form-label fw-semibold small mb-1">
          Nama Pemesan
        </label>
        <div className="input-group">
          <span className="input-group-text bg-white border-end-0 text-muted">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
            </svg>
          </span>
          <input
            type="text"
            className="form-control border-start-0 ps-1"
            placeholder="Masukkan nama lengkap..."
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
          />
        </div>
      </div>

      <div>
        <label className="form-label fw-semibold small mb-1">No HP / WA</label>
        <div className="input-group">
          <span className="input-group-text bg-white border-end-0 text-muted">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58z" />
            </svg>
          </span>
          <input
            type="tel"
            className="form-control border-start-0 ps-1"
            placeholder="08xxxxxxxxxx"
            value={noHp}
            onChange={(e) => setNoHp(e.target.value)}
            required
          />
        </div>
      </div>

      <div>
        <label className="form-label fw-semibold small mb-1">
          Metode Pengambilan
        </label>
        <div className="row g-2">
          {metodeOptions.map((item) => {
            const isSelected = metode === item;
            return (
              <div key={item} className="col-4">
                <button
                  type="button"
                  onClick={() => setMetode(item)}
                  className={`btn w-100 py-2 rounded-3 fw-medium ${metode === item ? "btn-light border-primary" : "btn-primary"}`}
                >
                  {item}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <label className="form-label fw-semibold small mb-1">
          Catatan (Opsional)
        </label>
        <div className="input-group">
          <span className="input-group-text bg-white border-end-0 text-muted">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M5 4a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1zm-.5 2.5A.5.5 0 0 1 5 6h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5M5 8a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1z" />
              <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm10-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1" />
            </svg>
          </span>
          <input
            type="text"
            className="form-control border-start-0 ps-1"
            placeholder="Tambahkan catatan jika ada..."
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={disabled}
        className="btn btn-primary w-100 py-2 mt-1 rounded-pill fw-semibold d-flex align-items-center justify-content-center gap-2"
      >
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
          <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
        </svg>
        Pesan Sekarang
      </button>
    </form>
  );
}