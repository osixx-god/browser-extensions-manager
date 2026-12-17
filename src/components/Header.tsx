interface headerProps {
  themeToggle: () => void;
  theme: string;
}
function Header({ themeToggle, theme }: headerProps) {
  return (
    <header className="flex justify-between bg-brand-neutral-0 p-2 rounded-xl w-full dark:bg-brand-neutral-700 text-brand-neutral-0">
      <img
        src={
          theme === "light"
            ? "/assets/images/logo.svg"
            : "/assets/images/logo-dark.svg"
        }
        alt="icon-logo"
      />
      <button
        onClick={themeToggle}
        className="p-2 bg-brand-neutral-600/10 rounded-xl dark:bg-brand-neutral-600 hover:bg-brand-neutral-600/50 dark:hover:bg-brand-neutral-800 focus:outline-none focus:ring-2 focus:ring-brand-red-400 focus:ring-offset-2 focus:ring-offset-brand-neutral-700"
      >
        <img
          src={
            theme === "light"
              ? "././assets/images/icon-moon.svg"
              : "././assets/images/icon-sun.svg"
          }
          alt="theme-switch icon"
        />
      </button>
    </header>
  );
}
export default Header;
