import { client } from "../.server/mongo";

let db = client.db("electronics");
let collection = db.collection("electronics");

export async function getElectronics() {
  return collection.find().toArray();
}

export async function getElectronicByTitle(title) {
  return collection.findOne({ title });
}
