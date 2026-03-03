import { useState } from "react";

const ThemeApp = () => {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
  };

  return <div>hello</div>;
};
export default ThemeApp;
