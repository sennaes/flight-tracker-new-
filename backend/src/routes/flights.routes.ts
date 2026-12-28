//Grouping endpoints (GETs) together and when req comes in router checks which endpoint matches the req
import { Router } from "express";

const router = Router();

//for example frontend sends GET /api/flights/searcj?flightNumer=TG123 -> Express wil comebine app.use()'s /api/flights + this search function to narrow down
router.get("/search", (req, res) => {
  const flightNumber = String(req.query.flightNumber ?? "").trim();

  if (!flightNumber) {
    return res.status(400).json({
      message: "Flight number is required"
    });
  }

  res.json({
    message: `Received flight number: ${flightNumber}`
  });
});

export default router;  //then when we import in app.ts we can use anotehr name 
                        // instead of routes from route/flights.routes
                        // so its, import flightRouter from "./rputes/flights.routes";