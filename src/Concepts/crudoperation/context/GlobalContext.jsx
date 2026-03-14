import React, { createContext, useState } from "react";

export const GlobalContextApi = createContext();
const GlobalContext = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  return (
    <div>
      <GlobalContextApi.Provider value={{ currentUser, setCurrentUser }}>
        {children}
      </GlobalContextApi.Provider>
    </div>
  );
};

export default GlobalContext;
