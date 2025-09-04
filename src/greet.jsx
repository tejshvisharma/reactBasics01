import { useState } from "react";

function Hello({ name = "Tejshvi" }) {
    const [clickCnt, setClickCnt] = useState(0);
    const [incStep, setIncStep] = useState(1);
    return (
      <>
        <h1>Hello, {name}!</h1>
        <div style={{ display: "flex", gap: "20px" }}>
          <p>You clicked {clickCnt} times.</p>
          <button onClick={() => setClickCnt(0)}>reset me</button>
        </div>
        <main
          style={{
            fontFamily: "system-ui",
            padding: 24,
            display: "grid",
            gap: 16,
            maxWidth: 480,
            margin: "0 auto",
          }}
        >
          <button onClick={() => setClickCnt((c) => c+incStep)}>
            Click me
          </button>
          <input
            type="Number"
            value={incStep}
            placeholder="Enter increment step"
            onChange={(e) => {setIncStep(Number(e.target.value));}}
          />
        </main>
      </>
    );
}



export default Hello;