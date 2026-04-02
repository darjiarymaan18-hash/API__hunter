 import React, { createContext, useState, useContext } from 'react';

const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
    

  const addToFavorites = (user) => {
    setFavorites((prev) => [...prev, user]);
  };
 
  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter(item => item.id !== id));
  
  };    

  return (
    <ApiContext.Provider value={{ 
      searchTerm, 
      setSearchTerm, 
      selectedUser, 
      setSelectedUser,
      favorites,
      addToFavorites,
      removeFromFavorites
    }}>
      {children}
    </ApiContext.Provider>
  );
};


export const useApi = () => {
  const context = useContext(ApiContext);
  if (!context) {
    throw new Error("useApi must be used within an ApiProvider");
  }
  return context;
};       






