import { useContext } from "react";
import { languageContext } from "../contexts/languageContext";

export const useLanguage = () => {
  const context = useContext(languageContext);
  if (!context)
    throw new Error("useTheme() must be used inside a ThemeProvider");
  return context;
};

// useCallBack
// useMemo

