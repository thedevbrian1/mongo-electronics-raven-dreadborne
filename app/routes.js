import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("products/:title", "routes/product.jsx"),
  route("products/:title/edit", "routes/editProduct.jsx"),
  route("products/new", "routes/newProduct.jsx"),
];
