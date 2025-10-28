import { createContext, useEffect, useState } from "react";

export const languageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const savedLang = localStorage.getItem("lang");
    return savedLang ? savedLang : "uz";
  });

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const onchangeLang = (language) => {
    setLang(language);
  };
  const value = { lang, onchangeLang };
  
  return (
    <languageContext.Provider value={value}>
      {children}
    </languageContext.Provider>
  );
};
