import { useState } from "react";
import data from "../data.json";
interface Extension {
  logo: string;
  name: string;
  description: string;
  isActive: boolean;
}
interface extensionProps {
  activeFilter: string;
}

function Extensions({ activeFilter }: extensionProps) {
  const [extensions, setExtension] = useState<Extension[]>(data);
  function removeExtension(name: string) {
    setExtension((prev) => prev.filter((item) => item.name !== name));
  }
  function handleToggle(name: string) {
    setExtension((prev) =>
      prev.map((item) => {
        if (name === item.name) {
          return { ...item, isActive: !item.isActive };
        } else {
          return item;
        }
      }),
    );
  }
  return (
    <ul className="flex flex-col mt-6 gap-2 md:grid md:grid-cols-2 lg:grid lg:grid-cols-3">
      {extensions
        .filter((item) => {
          if (activeFilter === "active") {
            return item.isActive;
          } else if (activeFilter === "inactive") {
            return !item.isActive;
          } else {
            return true;
          }
        })
        .map((item) => (
          <li
            key={item.name}
            className="bg-brand-neutral-0 dark:bg-brand-neutral-700 rounded-2xl p-6 shadow-lg shadow-brand-neutral-900/10   dark:border-amber-50 flex flex-col gap-3 dark:text-brand-neutral-0"
          >
            <div className="flex gap-4 mt-2 items-start">
              <img src={item.logo} alt="extension logo" />
              <div className="flex flex-col font-bold">
                {item.name}
                <span className="font-normal mt-1">{item.description}</span>
              </div>
            </div>
            <div className="flex mt-auto justify-between items-center">
              <button
                className="px-2 border border-brand-neutral-300/70 py-1 rounded-2xl hover:bg-brand-red-400 dark:hover:bg-brand-red-500"
                onClick={() => removeExtension(item.name)}
              >
                Remove
              </button>
              <button
                type="button"
                onClick={() => handleToggle(item.name)}
                aria-checked={item.isActive}
                role="switch"
                className={`w-7 px-0.5 h-4 rounded-lg ${item.isActive === false ? "bg-brand-neutral-600/40 dark:bg-brand-neutral-600" : "bg-brand-red-400 "}`}
              >
                <span
                  className={`w-3 h-3 block rounded-full bg-brand-neutral-0 ${item.isActive === false ? "" : "ml-auto"} `}
                ></span>
              </button>
            </div>
          </li>
        ))}
    </ul>
  );
}
export default Extensions;
