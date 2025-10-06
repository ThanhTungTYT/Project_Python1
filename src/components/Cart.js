const sampleCart= [
  {id: 1, name: "Laptop Gaming", price: "25.000.000đ", quantity: 1, urlimg: "https://www.google.com.vn/imgres?q=%E1%BA%A3nh%20laptop&imgurl=https%3A%2F%2Fcdn.tgdd.vn%2FFiles%2F2017%2F01%2F19%2F939425%2Fcach-cai-hinh-nen-may-tinh-khong-bi-mo_1280x720-800-resize.jpg&imgrefurl=https%3A%2F%2Fwww.thegioididong.com%2Ftin-tuc%2Fcach-giu-nguyen-chat-luong-anh-khi-su-dung-lam-hinh-nen-939425&docid=jiCOxuOwoulAvM&tbnid=556vlom78aIxEM&vet=12ahUKEwiq7fOBvI-QAxVmsVYBHaCBMCYQM3oECBgQAA..i&w=800&h=450&hcb=2&ved=2ahUKEwiq7fOBvI-QAxVmsVYBHaCBMCYQM3oECBgQAA"}
]

export default function Cart() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Giỏ hàng 🛒</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {sampleCart.map((item) => (
          <div key={item.id} style={{ display: "flex", alignItems: "center", border: "1px solid #ddd", borderRadius: "8px", padding: "10px" }}>
            <img src={item.urlimg} alt={item.name} style={{ width: "100px", height: "100px", borderRadius: "8px", objectFit: "cover", marginRight: "10px" }} />
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: 0 }}>{item.name}</h3>
              <p style={{ margin: 0 }}>Giá: {item.price}</p>
              <p style={{ margin: 0 }}>Số lượng: {item.quantity}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
