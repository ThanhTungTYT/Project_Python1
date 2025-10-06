import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Products from "./components/Products";
import Cart from "./components/Cart";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", background:"#eee", marginBottom: "20px" }}>
        <Link to="/" style={{ margin: "0 10px" }}>Trang chủ</Link> | 
        <Link to="/products" style={{ margin: "0 10px" }}>Sản phẩm</Link> | 
        <Link to="/cart" style={{ margin: "0 10px" }}>Giỏ hàng</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

