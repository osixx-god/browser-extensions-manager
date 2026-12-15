import { type Dispatch, type SetStateAction } from "react";
interface filterProps {
  activeFilter: string;
  setActiveFilter: Dispatch<SetStateAction<string>>;
}

function Filter({ setActiveFilter, activeFilter }: filterProps) {
  function handleFilters(filter: string) {
    setActiveFilter(filter);
  }
  return (
    <div className="flex justify-between mx-auto my-6 w-full px-4 max-w-sm ">
      <button
        onClick={() => handleFilters("all")}
        className={`px-6 py-1 rounded-2xl  ${
          activeFilter === "all"
            ? "bg-brand-red-700 text-white"
            : "bg-brand-neutral-0 text-brand-neutral-900  dark:bg-brand-neutral-600 dark:text-brand-neutral-0"
        }`}
      >
        All
      </button>
      <button
        onClick={() => handleFilters("active")}
        className={`px-6 py-1 rounded-2xl ${
          activeFilter === "active"
            ? "bg-brand-red-700 text-white"
            : "bg-brand-neutral-0 text-brand-neutral-900 dark:bg-brand-neutral-600 dark:text-brand-neutral-0"
        }`}
      >
        Active
      </button>
      <button
        onClick={() => handleFilters("inactive")}
        className={`px-6 py-1 rounded-2xl  ${
          activeFilter === "inactive"
            ? "bg-brand-red-700 text-white"
            : "bg-brand-neutral-0 text-brand-neutral-900  dark:bg-brand-neutral-600 dark:text-brand-neutral-0"
        }`}
      >
        Inactive
      </button>
    </div>
  );
}
export default Filter;
