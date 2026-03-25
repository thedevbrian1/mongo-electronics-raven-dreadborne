import { Form, redirect, useNavigate } from "react-router";
import { Input } from "../components/Input";
import {
  deleteProduct,
  getElectronicByTitle,
  updateProduct,
} from "../models/electronics";

export async function loader({ params }) {
  let { title } = params;

  let product = await getElectronicByTitle(title);

  let modifiedProduct = {
    ...product,
    id: product._id.toString(),
  };

  return modifiedProduct;
}

export async function action({ request }) {
  let formData = await request.formData();

  let action = formData.get("_action");

  switch (action) {
    case "update-product": {
      let title = formData.get("title");
      let price = formData.get("price");
      let description = formData.get("description");
      let imageSrc = formData.get("image-src");

      //   TODO: Only update the fields that have changed

      await updateProduct({ title, price, description, imageSrc });

      return redirect(`/products/${title}`);
    }
    case "delete-product": {
      let id = formData.get("id");

      await deleteProduct(id);

      return redirect("/");
    }
  }

  return null;
}

export default function EditProduct({ loaderData }) {
  console.log({ loaderData });
  let navigate = useNavigate();

  return (
    <main className="max-w-xl mx-auto mt-16">
      <button
        onClick={() => navigate(-1)}
        className="border border-gray-300 px-4 py-2 rounded-lg active:scale-[.97]"
      >
        Back
      </button>
      <h1 className="font-bold text-5xl mt-8">Edit Product</h1>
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
          name="_action"
          value="update-product"
          className="bg-green-700 hover:bg-green-500 active:scale-[.97] px-4 py-2 rounded-lg"
        >
          Save
        </button>
      </Form>

      <div className="bg-red-200 p-8 mt-8 rounded-lg">
        <p className="text-black font-bold">
          This action is irreversible; proceed with caution!
        </p>

        <button
          type="button"
          command="show-modal"
          commandfor="delete-dialog"
          className="bg-red-700 hover:bg-red-500 active:scale-[.97] px-4 py-2 rounded-lg mt-4"
        >
          Delete product
        </button>
      </div>
      <dialog
        id="delete-dialog"
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 min-w-60 lg:min-w-96 rounded-xl"
      >
        <div className="flex justify-end">
          <button
            command="close"
            commandfor="delete-dialog"
            aria-label="close dialog"
          >
            X
          </button>
        </div>
        <h2 className="mt-4">Are you sure you want to delete this product?</h2>
        <Form method="post" className="mt-4">
          <input type="hidden" name="id" value={loaderData.id} />
          <button
            type="submit"
            name="_action"
            value="delete-product"
            className="bg-red-700 hover:bg-red-500 active:scale-[.97] px-4 py-2 rounded-lg"
          >
            Delete product
          </button>
        </Form>
      </dialog>
    </main>
  );
}
