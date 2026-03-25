import { Link, useNavigate } from "react-router";
import { getElectronicByTitle } from "../models/electronics";

export async function loader({ params }) {
  let { title } = params;

  let product = await getElectronicByTitle(title);

  return product;
}

export default function Product({ loaderData }) {
  let navigate = useNavigate();

  return (
    <main className="max-w-5xl mx-auto mt-16">
      <div className="flex justify-between">
        <button
          onClick={() => navigate(-1)}
          className="border border-gray-300 px-4 py-2 rounded-lg active:scale-[.97]"
        >
          Back
        </button>
        <Link
          to={`/products/${loaderData.title}/edit`}
          className="bg-green-700 hover:bg-green-500 active:scale-[.97] px-4 py-2 rounded-lg"
        >
          Edit product
        </Link>
      </div>
      <div className="grid lg:grid-cols-2 gap-8 mt-8">
        <div>
          <img
            src={loaderData.imageSrc}
            alt={`Image of ${loaderData.title}`}
            className="w-full h-full"
          />
        </div>
        <div className="space-y-4">
          <h1 className="font-bold text-5xl">{loaderData.title}</h1>
          <p className="text-orange-500">Ksh {loaderData.price}</p>
          <p>{loaderData.description}</p>
        </div>
      </div>
    </main>
  );
}

// CRUD
