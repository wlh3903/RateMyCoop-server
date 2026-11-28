import { MongoClient } from "mongodb";
require('dotenv').config();
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is not defined");
}

const client = new MongoClient(MONGODB_URI);

const getCollection = (collectionName: string) => {
    return client.db("RateMyCoop").collection(collectionName);
}

const collections = {
  companies: getCollection("companies"),
  degrees: getCollection("degrees"),
  reviews: getCollection("reviews"),
  users: getCollection("users"),
  industries: getCollection("industries"),
}

export {
  client as default,
  collections
};