import { useEffect, useState } from "react"; 
//UseState Remembers something, e.g. users input until they click search they might go do smth else or display what they are typing 
//useEffect When the component first appears or rerendering, React runs the code inside useEffect.

//dont forget about RERENDERING 
function App() {
  const [message, setMessage] = useState("");  //message = value thats been currently changed into, setMessage = func that updates message, useState = set initial value + key for remembering current value for change
  const [flightNumber, setFlightNumber] = useState("");
  const [searchResult, setSearchResult] = useState("");

  async function handleSearch() {
    const res = await fetch(
      `http://localhost:3000/api/flights/${flightNumber}`
    );

    const data = await res.json();

    setSearchResult(data.message);
  }


  useEffect(() => {
    async function getHealth() {
      const res = await fetch("http://localhost:3000/api/health"); //res stores response returned by fetch: is JSON 
      const data = await res.json(); // parsed: is OBJ, so js can access its properties like data.message
      setMessage(data.message);
    }

    getHealth();
  }, []); //[] is empty = runs when App first appear. If [message] = runs initial + when message chnages,  no [] = after every render

  return (
    <main>
      <h1>Flight Tracker</h1> 
      <p>{message}</p>

      <input
        type="text"
        placeholder="Enter flight number"
        value={flightNumber} // Set equal to each other: flightnumber will change because of onchnage so we set that to be value
        onChange={(e) => setFlightNumber(e.target.value)}   //keep track of what user types and put the latest thing in flightNumber
      /> 

      <button onClick = {handleSearch}> 
        Search
      </button> 
      <p>{searchResult}</p>
    </main>
  );
}

export default App;
