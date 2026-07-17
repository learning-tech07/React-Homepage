import React, { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {

  const [user, setUser] = useState({
    name: "Anamika",
    darkTheme: true,
  });

  const toggleTheme = () => {
    setUser((prev) => ({
      ...prev,
      darkTheme: !prev.darkTheme,
    }));
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        toggleTheme,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};