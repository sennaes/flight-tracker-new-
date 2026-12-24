import "dotenv/config"; //This tells Node.js to load the .env file.
import app from "./app";

const PORT = process.env.PORT || 3000; //check whetehr an envi var named PORT exists 

app.listen(PORT, () => { 
  console.log(`Server running on port ${PORT}`);
});

//This tells Node.js to start our backend server on port 3000 by default. Express starts listenng to event 