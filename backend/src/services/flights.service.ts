// export so controller can use htis function. Here we use name export, when import we neeed {} and the name must match between files. We dont use default export because its used when the file primarirl present one thing. In this case, service file contain many related function
export function searchFlights(flightNumber: string) {   //typescrupt annotation that expect flightnumber to be a string
  return {
    message: `Received flight number: ${flightNumber}` 
  };
}

