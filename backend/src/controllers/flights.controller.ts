import { Request, Response } from "express";
import { searchFlights as searchFlightsService } from "../services/flights.service";
// make it searchFlightsService because controller file already have function named searchFlights

export function searchFlights(req: Request, res: Response) {
  const flightNumber = String(req.query.flightNumber ?? "").trim();

  if (!flightNumber) {
    return res.status(400).json({
      message: "Flight number is required"
    });
  }

  const result = searchFlightsService(flightNumber);

  return res.json(result);
}