import "server-only";
import { isValidObjectId, type Model } from "mongoose";
import { notFound } from "@/server/http/app-error";

// Loads one document that belongs to the user. Other users' data looks like "not found".
export async function findOwned<TFields>(
  model: Model<TFields>,
  documentId: string,
  userId: string,
) {
  if (!isValidObjectId(documentId)) {
    throw notFound();
  }
  const document = await model.findOne({ _id: documentId, userId });
  if (!document) {
    throw notFound();
  }
  return document;
}
