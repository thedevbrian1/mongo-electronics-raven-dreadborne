import { Link } from "react-router";
import { getElectronics } from "../models/electronics";
import { Welcome } from "../welcome/welcome";

export function meta() {
  return [
    { title: "Electronics" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader() {
  let electronics = await getElectronics();

  // Add an id property with a string value to each product
  let modifiedElectronics = electronics.map((product) => ({
    ...product,
    id: product._id.toString(),
  }));

  // console.log({ electronics, modifiedElectronics });

  return modifiedElectronics;
}

export default function Home({ loaderData }) {
  return (
    <main className="max-w-5xl mx-auto mt-16">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-5xl">Products</h1>
        <Link to="/products/new" className="bg-green-700 px-4 py-2 rounded-lg">
          Create product
        </Link>
      </div>
      <div className="mt-8">
        {loaderData.length === 0 ? (
          <p>No products</p>
        ) : (
          <ul className="grid grid-cols-3 gap-8">
            {loaderData.map((product) => (
              <li key={product.id}>
                <div className="flex flex-col gap-2">
                  <Link to={`/products/${product.title}`} className="order-1">
                    <h2 className=" text-xl"> {product.title}</h2>
                  </Link>
                  <img
                    src={product.imageSrc}
                    alt={`Image of ${product.title}`}
                    className="h-72 w-full"
                  />
                </div>
                <p className="mt-2 text-orange-500">Ksh {product.price}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
