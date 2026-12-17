import React from "react";
import "./App.css";
import { users as data } from "./data/data";
import Table from "./components/Table";

function App() {
  return (
    <>
      <h1>user table</h1>
      <Table users={data} />
    </>
  );
}

export default App;