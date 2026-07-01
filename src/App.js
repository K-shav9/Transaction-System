// import { useRef, useState } from 'react';
// import './App.css';
// import Home from './components/Home';

// function App() {

//   const [time, setTime] = useState(0);
//   const intervalRef = useRef(null);

//   const handleStart = () => {
//     if (intervalRef.current) return;
//     intervalRef.current = setInterval(() => {
//       setTime((prev) => (prev + 10), 10)
//     }, 10)
//   }

//   const handleStop = () => {
//     clearInterval(intervalRef.current);
//     intervalRef.current = null;
//     // setTime(0);
//   }

//   const handleReset = () => {
//     clearInterval(intervalRef.current);
//     intervalRef.current = null;
//     setTime(0);
//   }

//   const hours = Math.floor(time / 3600000);
//   const minutes = Math.floor((time / 3600000) / 60000);
//   const seconds = Math.floor((time % 60000) / 1000);
//   const milliSeconds = Math.floor((time % 1000) / 10)

//   return (
//     <div className="">
//       <div>
//         <h2>
//           {String(hours).padStart(2, "0")}:
//           {String(minutes).padStart(2, "0")}:
//           {String(seconds).padStart(2, "0")}</h2>
//         {/* {String(milliSeconds).padStart(2, "0")} */}
//       </div>

//       <button onClick={handleStart}>Start</button>
//       <button onClick={handleStop}>Stop</button>
//       <button onClick={handleReset}>Reset</button>

//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Transactions from "./pages/Transaction";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Transactions />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;