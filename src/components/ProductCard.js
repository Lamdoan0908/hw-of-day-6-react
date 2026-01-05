import { Card, CardContent, CardMedia, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <Card>
      <CardMedia
        component="img"
        height="200"
        image={product.image}
      />
      <CardContent>
        <Typography variant="h6">{product.title}</Typography>
        <Typography>${product.price}</Typography>

        <Button
          variant="outlined"
          sx={{ mt: 1 }}
          onClick={() => navigate(`/product/${product.id}`)}
        >
          Xem chi tiết
        </Button>
      </CardContent>
    </Card>
  );
}

export default ProductCard;
