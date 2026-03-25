import { client, ObjectId } from "../.server/mongo";

let db = client.db("electronics");
let collection = db.collection("electronics");

export async function getElectronics() {
  return collection.find().toArray();
}

export async function getElectronicByTitle(title) {
  return collection.findOne({ title });
}

export async function createProduct(product) {
  return collection.insertOne(product);
}

export async function updateProduct(product) {
  return collection.updateOne(
    { title: product.title },
    {
      $set: product,
    },
  );
}

export async function deleteProduct(id) {
  return collection.deleteOne({
    _id: ObjectId.createFromHexString(id),
  });
}
