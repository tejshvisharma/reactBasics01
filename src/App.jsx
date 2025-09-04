
import { useState } from 'react';
import './App.css'
import Hello from "./greet.jsx"

function App() {
  const [who,setWho] = useState("who");
  return (
    <>
      <Hello name={who} />
      <input 
      style={{fontFamily: "system-ui",
            padding: 24,
            display: "grid",
            gap: 16,
            maxWidth: 480,
            margin: "0 auto"
        
      }}
      placeholder='Your Name!'
      value={who}
      onChange={(e)=> setWho(e.target.value)}
       />
    </>
  );
}

export default App;
