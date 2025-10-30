import React from "react";
import Navbar from "./Component/Navbar";

export default function App() {
  return (
    <>
      <div>
        <Navbar />
      </div>
      <div className="flex justify-center items-center h-screen text-3xl font-bold">
        Hello, RetroCart Portal!
      </div>
    </>
  );
}
