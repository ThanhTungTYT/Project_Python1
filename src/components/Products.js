const sampleProducts = [
  { id: 1, name: "Laptop Gaming", price: "25,000,000₫" },
  { id: 2, name: "Điện thoại iPhone 15", price: "30,000,000₫" },
  { id: 3, name: "Tai nghe Bluetooth", price: "1,200,000₫" },
  { id: 4, name: "Màn hình Máy tính", price: "1,300,000₫" }
];

export default function Products() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Sản phẩm</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {sampleProducts.map((p) => (
          <li key={p.id} style={{ margin: "10px 0", padding: "10px", border: "1px solid #ddd", borderRadius: "8px" }}>
            <h3>{p.name}</h3>
            <p>Giá: {p.price}</p>
            <button style={{ padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}>
              Thêm vào giỏ
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
