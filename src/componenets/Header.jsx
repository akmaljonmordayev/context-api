import React from "react";
import { useTheme } from "../hooks/useTheme";
import { useLanguage } from "../hooks/useLanguage";
function Header() {
  const { theme, toggleTheme } = useTheme();
  const { lang, onchangeLang } = useLanguage();
  return (
    <header className={theme}>
      <h1>header</h1>
      <button onClick={toggleTheme}>Switch Theme</button>
      <h1>{lang}</h1>
      <select onChange={(e) => onchangeLang(e.target.value)}>
        <option value="uz">uz</option>
        <option value="eng">eng</option>
        <option value="ru">ru</option>
      </select>
    </header>
  );
}

export default Header;
