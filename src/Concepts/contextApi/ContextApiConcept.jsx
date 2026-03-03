import React, { createContext } from "react";
import C1 from "./C1";
import C4 from "./C4";
import C2 from "./C2";
import A1 from "./A1";

export const GlobalContext = createContext();
const ContextApiConcept = () => {
  const data = {
    username: "sundari",
    message: "i love u",
  };
  return (
    <div>
      <GlobalContext.Provider value={data}>
        <C2 />
      </GlobalContext.Provider>
      <A1 />
    </div>
  );
};
export default ContextApiConcept;
