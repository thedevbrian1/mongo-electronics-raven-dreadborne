import { getElectronicByTitle } from "../models/electronics";

export async function loader({ params }) {
  let { title } = params;

  let product = await getElectronicByTitle(title);

  return product;
}

export default function Product({ loaderData }) {
  return (
    <main className="max-w-5xl mx-auto mt-16 grid lg:grid-cols-2 gap-8">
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
    </main>
  );
}

// CRUD
