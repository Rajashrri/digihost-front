import React, { createContext, useContext, useState } from "react";

const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
    const [view, setView] = React.useState(
    window.innerWidth <= 767 ? "list" : "grid"
  );
  

  return (
    <PortfolioContext.Provider value={{ view, setView }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolioView = () => useContext(PortfolioContext);