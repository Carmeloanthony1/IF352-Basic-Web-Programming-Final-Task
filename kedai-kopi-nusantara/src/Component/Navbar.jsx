export default function Navbar({ total_item = 0 }) {
  return (
    <nav className="d-flex bg-secondary rounded-3">
      <div className="d-flex flex-row w-100 justify-content-between align-items-center p-3">
        <h2 className="d-flex align-items-center mb-0">KOPI NUSANTARA</h2>

        <div className="position-relative bg-primary rounded-circle p-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: 45, height: 45, fill: "#CDCABF" }}
            viewBox="0 0 640 640"
          >
            <path d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z" />
          </svg>

          <span
            className="position-absolute bg-danger text-white fw-semibold rounded-circle d-flex justify-content-center align-items-center"
            style={{ width: 25, height: 25, top: "4%", right: "-4%" }}
          >
            {total_item}
          </span>
        </div>
      </div>
    </nav>
  );
}