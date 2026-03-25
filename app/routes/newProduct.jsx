import { Form, redirect, useNavigate, useNavigation } from "react-router";
import { Input } from "../components/Input";
import { createProduct } from "../models/electronics";

// Handles POST,PUT,PATCH,DELETE requests
export async function action({ request }) {
  // Retrieve submitted data

  let formData = await request.formData();

  let title = formData.get("title");
  let price = formData.get("price");
  let description = formData.get("description");
  let imageSrc = formData.get("image-src");

  //   Store the product data in the db
  let res = await createProduct({ title, price, description, imageSrc });

  return redirect(`/products/${title}`);
}

export default function NewProduct() {
  let navigate = useNavigate();
  let navigation = useNavigation();

  let isSubmitting = navigation.state === "submitting";

  return (
    <main className="max-w-xl mx-auto mt-16">
      <button
        onClick={() => navigate(-1)}
        className="border border-gray-300 px-4 py-2 rounded-lg active:scale-[.97]"
      >
        Back
      </button>
      <h1 className="font-bold text-5xl mt-8">Create Product</h1>
      <Form method="post" className="space-y-4 mt-8">
        <div>
          <label htmlFor="title">Title</label>
          <Input type="text" name="title" />
        </div>

        <div>
          <label htmlFor="price">Price</label>
          <Input type="number" name="price" />
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <Input type="text" name="description" />
        </div>

        <div>
          <label htmlFor="image-src">Image link</label>
          <Input type="text" name="image-src" />
        </div>

        <button
          type="submit"
          className="bg-green-700 hover:bg-green-500 active:scale-[.97] px-4 py-2 rounded-lg"
        >
          {isSubmitting ? "Creating..." : "Create"}
        </button>
      </Form>
    </main>
  );
}
