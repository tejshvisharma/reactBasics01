import { useState } from "react";

function Hello({ name = "Tejshvi" }) {
    const [clickCnt, setClickCnt] = useState(0);
    return (
      <>
        <h1>Hello, {name}!</h1>
        <div style={{"display":"flex",
          "gap":"20px"
        }}>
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
          <button onClick={() => setClickCnt((c) => c + 1)}>Click me</button>
        </main>
      </>
    );
}



export default Hello;