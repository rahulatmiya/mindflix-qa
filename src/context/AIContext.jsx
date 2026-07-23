import { createContext, useState, useContext } from 'react';

const AIContext = createContext();

export const AIProvider = ({ children }) => {
  const [activeModel, setActiveModel] = useState('groq'); // 'groq' or 'gemini'

  return (
    <AIContext.Provider value={{ activeModel, setActiveModel }}>
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => useContext(AIContext);
