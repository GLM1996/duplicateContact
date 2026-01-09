import React, { useState } from "react";
import { useLoadFubContext } from "./hooks/useLoadFubContext";
import { useFubContext } from "./store/useFubContext";
import StatusPerson from "./components/StatusPerson";

export default function App() {
  const [isDuplicated, setIsDuplicated] = useState(false)

  const changeDuplicated = (status) => {
    setIsDuplicated(status)
  }
  useLoadFubContext();

  const { loading, error } = useFubContext();

  if (loading) return <div>Cargando contexto...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div className={`flex flex-col w-full items-center p-2 ${isDuplicated ? "bg-amber-400" : "bg-blue-300"}`}>
      <h1>Duplicated Contact Detector</h1>
      <StatusPerson onDuplicated={changeDuplicated} />
    </div>
  );
}
