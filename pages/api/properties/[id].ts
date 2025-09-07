import { NextApiRequest, NextApiResponse } from "next";

import { PROPERTYLISTINGSAMPLE } from "../../../constants";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const {
    query: { id },
    method,
  } = req;

  if (method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Find property by id field
  const property = PROPERTYLISTINGSAMPLE.find(
    (p) => String(p.id) === String(id)
  );

  if (!property) {
    return res.status(404).json({ message: "Property not found" });
  }

  return res.status(200).json(property);
}
