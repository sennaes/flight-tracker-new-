import express from "express"; 
import cors from "cors";

const app = express();  //creates Express backend application, defines how req are handled 

//middleware: code that runs when a request passes through Express app, before reaching route handler 
app.use(cors());
app.use(express.json());

//ask express to handle get req -> listen to this api/health path -> if matches run func -> res.json:s ends json response because we are doing key&valu
app.get("/api/health", (req, res) => {  //health bc its used to check backend status 
  res.json({
    status: "OK",           
    message: "Flight Tracker backend is working!"
  });
});

app.get("/api/flights/:flightNumber", (req, res) => { //:flightNumber is the actual flight num, front end sends req thru here
  const flightNumber = req.params.flightNumber; // extract flightnumber from url (coming from frontend since its separated)

  res.json({
    message: `Received flight number: ${flightNumber}`
  });
})
export default app;