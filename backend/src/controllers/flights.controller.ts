import { Request, Response } from "express";

export function searchFlights(req: Request, res: Response) {
  const flightNumber = String(req.query.flightNumber ?? "").trim();

  if (!flightNumber) {
    return res.status(400).json({
      message: "Flight number is required"
    });
  }

  return res.json({
    message: `Received flight number: ${flightNumber}`
  });
}