import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("products/:title", "routes/product.jsx"),
];
