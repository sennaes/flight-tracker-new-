import { useEffect, useState } from "react"; 
//UseState Remembers something, e.g. users input until they click search they might go do smth else or display what they are typing 
//useEffect When the component first appears or rerendering, React runs the code inside useEffect.

//dont forget about RERENDERING 
function App() {
  const [message, setMessage] = useState("");  //message = value thats been currently changed into, setMessage = func that updates message, useState = set initial value + key for remembering current value for change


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
    </main>
  );
}

export default App;
