import { Form, redirect } from "react-router";
import { Input } from "../components/Input";
import { getElectronicByTitle, updateProduct } from "../models/electronics";

export async function loader({ params }) {
  let { title } = params;

  let product = await getElectronicByTitle(title);

  return product;
}

export async function action({ request }) {
  let formData = await request.formData();

  let title = formData.get("title");
  let price = formData.get("price");
  let description = formData.get("description");
  let imageSrc = formData.get("image-src");

  //   TODO: Only update the fields that have changed

  await updateProduct({ title, price, description, imageSrc });

  return redirect(`/products/${title}`);
}

export default function EditProduct({ loaderData }) {
  return (
    <main className="max-w-xl mx-auto mt-16">
      <h1 className="font-bold text-5xl">Edit Product</h1>
      <Form method="post" className="space-y-4 mt-8">
        <div>
          <label htmlFor="title">Title</label>
          <Input type="text" name="title" defaultValue={loaderData.title} />
        </div>

        <div>
          <label htmlFor="price">Price</label>
          <Input type="number" name="price" defaultValue={loaderData.price} />
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <Input
            type="text"
            name="description"
            defaultValue={loaderData.description}
          />
        </div>

        <div>
          <label htmlFor="image-src">Image link</label>
          <Input
            type="text"
            name="image-src"
            defaultValue={loaderData.imageSrc}
          />
        </div>

        <button
          type="submit"
          className="bg-green-700 hover:bg-green-500 active:scale-[.97] px-4 py-2 rounded-lg"
        >
          Save
        </button>
      </Form>
    </main>
  );
}
