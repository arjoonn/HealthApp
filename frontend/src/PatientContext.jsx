import { createContext, useState } from "react";

export const PatientContext = createContext(null);

export function PatientProvider({ children }) {
  const [patient, setPatient] = useState({ pid: null, pname: "" });

  return (
    <PatientContext.Provider value={{ ...patient, setPatient }}>
      {children}
    </PatientContext.Provider>
  );
}
