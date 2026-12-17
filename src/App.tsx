import { useState } from "react";
import Header from "./components/Header";
import Filter from "./components/Filter";
import Extensions from "./components/Extensions";

function App() {
  const [activeFilter, setActiveFilter] = useState("all");

  const [theme, setTheme] = useState("light");
  function themeToggle() {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  }

  return (
    <>
      <div className=" w-full min-h-screen bg-brand-neutral-200 dark:bg-brand-neutral-900 **:transition-colors **:duration-300 **:ease-in-out ">
        <div className=" p-4  text-brand-neutral-900  dark:text-brand-neutral-0 h-full flex flex-col justify-center items-center mx-auto md:max-w-4xl lg:max-w-6xl">
          <Header themeToggle={themeToggle} theme={theme} />
          <Filter
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />
          <Extensions
            activeFilter={activeFilter}
          />
        </div>
      </div>
    </>
  );
}

export default App;
