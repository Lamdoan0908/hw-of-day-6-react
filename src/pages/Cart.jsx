import { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";

function Cart() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    Promise.all(
      cart.map(id =>
        fetch(`https://fakestoreapi.com/products/${id}`).then(res => res.json())
      )
    ).then(data => setProducts(data));
  }, []);

  const total = products.reduce((sum, p) => sum + p.price, 0);

  return (
    <Container>
      <Typography variant="h4">Giỏ hàng</Typography>

      {products.map(p => (
        <Typography key={p.id}>{p.title} - ${p.price}</Typography>
      ))}

      <Typography variant="h6">Tổng tiền: ${total}</Typography>
    </Container>
  );
}

export default Cart;
