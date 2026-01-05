import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button, Container, Typography } from "@mui/material";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Đã thêm vào giỏ hàng");
  };

  if (!product) return <p>Loading...</p>;

  return (
    <Container>
      <Typography variant="h4">{product.title}</Typography>
      <img src={product.image} width={300} alt={product} />
      <Typography>{product.description}</Typography>
      <Typography variant="h6">${product.price}</Typography>

      <Button variant="contained" onClick={addToCart}>
        Thêm vào giỏ hàng
      </Button>
    </Container>
  );
}

export default ProductDetail;
