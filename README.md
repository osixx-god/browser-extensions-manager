# Browser Extensions Manager UI

My solution to the [Browser extensions manager UI](https://www.frontendmentor.io/challenges) challenge on Frontend Mentor. The app lets you browse a list of browser extensions, filter them by status, switch them on or off, remove them, and change between light and dark themes.

## Live demo

- Live site: _add your deployed URL here_
- Solution page: _add your Frontend Mentor solution URL here_

## Screenshot

_Add a screenshot here, for example `![Desktop view](./screenshot.png)`_

## Features

- Filter extensions by **All**, **Active** or **Inactive**
- Toggle each extension on or off, with each card keeping its own state
- Remove extensions from the list
- Switch between light and dark mode, including a matching logo for each theme
- Responsive layout: one column on mobile, two on tablet and three on desktop
- Hover and focus states on interactive elements

## Built with

- [React](https://react.dev/) with TypeScript
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/), with custom brand colors set up in an `@theme` block
- Noto Sans from Google Fonts

## What I learned

- **Lifting state up:** the active filter lives in `App` so that `Filter` can change it and `Extensions` can read it.
- **Derived data:** the visible list is worked out from the full list and the current filter on each render, so there is no second copy of the data in state.
- **Immutable updates:** `map` and `filter` with the `prev` form of the state setter produce new arrays when toggling or removing an item.
- **Manual dark mode in Tailwind v4:** `@custom-variant dark` makes the `dark:` utilities follow a `dark` class on the `<html>` element instead of the operating system setting.
- **Responsive layout:** a flex column on mobile that becomes a grid at larger breakpoints, plus `mt-auto` to pin the card actions to the bottom.

## Getting started

```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO

# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open `http://localhost:5173` in your browser.

To create a production build:

```bash
npm run build
```

## Project structure

```
src/
  components/
    Header.tsx       Logo and theme toggle
    Filter.tsx       Title and All / Active / Inactive buttons
    Extensions.tsx   Extension cards, toggle and remove logic
  data.json          Extension data from the starter files
  App.tsx            Holds the filter and theme state
  index.css          Tailwind setup, theme colors and dark variant
public/
  assets/images/     Logos and icons
```

## Possible improvements

- Save the theme and the extension list in `localStorage`
- Slide the toggle thumb with a transition
- Add a way to reset removed extensions
- Respect the operating system theme on first load

## Author

- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
- Frontend Mentor: [@YOUR-USERNAME](https://www.frontendmentor.io/profile/YOUR-USERNAME)
