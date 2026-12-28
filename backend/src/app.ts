import express from "express"; 
import cors from "cors";
import flightRouter from "./routes/flights.routes";

const app = express();  //creates Express backend application, defines how req are handled 

//middleware: code that runs when a request passes through Express app, before reaching route handler 
app.use(cors());
app.use(express.json());
app.use("/api/flights", flightRouter);  //whenever a req comes to a URL starting with /api/flights, pass it to flightRouter to handle


//ask express to handle get req -> listen to this api/health path -> if matches run func -> res.json: sends response as JSON because we are doing key&valu
app.get("/api/health", (req, res) => {  //health bc its used to check backend status 
  res.json({
    status: "OK",           
    message: "Flight Tracker backend is working!"
  });
});

export default app;