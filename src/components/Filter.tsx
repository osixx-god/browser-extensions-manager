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
    <div className="flex flex-col  my-9 w-full px-4 gap-2 md:max-w-4xl lg:max-w-6xl md:flex-row md:justify-between md:items-center ">
      <h1 className="text-4xl font-bold mx-auto md:mx-0 ">Extensions List</h1>

      <div className=" my-6 flex items-center justify-center px-4 gap-3 md:my-0 max-[359px]:flex-col">
        <button
          onClick={() => handleFilters("all")}
          className={`px-6 py-1 rounded-2xl  ${
            activeFilter === "all"
              ? "bg-brand-red-700 text-white hover:bg-brand-red-500 dark:hover:bg-brand-red-500"
              : "bg-brand-neutral-0 text-brand-neutral-900 hover:bg-brand-neutral-600/50  dark:bg-brand-neutral-600 dark:text-brand-neutral-0 dark:hover:bg-brand-neutral-700"
          }`}
        >
          All
        </button>
        <button
          onClick={() => handleFilters("active")}
          className={`px-6 py-1 rounded-2xl ${
            activeFilter === "active"
              ? "bg-brand-red-700 text-white dark:hover:bg-brand-red-500 hover:bg-brand-red-500"
              : "bg-brand-neutral-0 text-brand-neutral-900 hover:bg-brand-neutral-600/50 dark:bg-brand-neutral-600 dark:text-brand-neutral-0 dark:hover:bg-brand-neutral-700"
          }`}
        >
          Active
        </button>
        <button
          onClick={() => handleFilters("inactive")}
          className={`px-6 py-1 rounded-2xl  ${
            activeFilter === "inactive"
              ? "bg-brand-red-700 text-white dark:hover:bg-brand-red-500 hover:bg-brand-red-500"
              : "bg-brand-neutral-0 text-brand-neutral-900 hover:bg-brand-neutral-600/50 dark:bg-brand-neutral-600 dark:text-brand-neutral-0 dark:hover:bg-brand-neutral-700"
          }`}
        >
          Inactive
        </button>
      </div>
    </div>
  );
}
export default Filter;
