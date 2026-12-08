# Render Detective

**Class session:** Week 8 – Day 5: How React Renders

**Author:** Teta Aline

## What it does

A page of small labs (local data only) that show when and why React renders. Open the browser console to see the render logs.

- **B. Labs:** a parent counter whose child logs "Child rendered" on every click, and a colour lab where setting the same value doesn't change anything.
- **C. DraftInput:** a checkbox switches between "same position" (the draft is kept when you switch person) and "different key" (the draft is reset).
- **D. StudentList:** under a parent counter, the normal list re-renders every time ("4A") and the `memo` list does not ("4B").
- **E. Contacts:** stable ids, a light/dark Theme button, case-insensitive search, a "Favorites only" checkbox with an empty state, Save/Unsave using a `useCallback` updater, and `ContactList` + `memo` `ContactCard` with render logs.

## How to run it

```bash
npm install
npm run dev
```

## A. Trigger → render → commit

1. **Trigger:** something asks React to update: the first load, or a state change (`setCount(...)`).
2. **Render:** React calls the component functions to work out what the screen should look like. Nothing on the screen changes yet.
3. **Commit:** React compares the new result with the old one and changes only the parts of the real DOM that are different.

A render does not always mean the screen changes: if the result is the same, the commit does nothing.

### Three reasons a component re-renders

1. **Its own state changes**, like the counter button in Lab B.
2. **Its parent re-renders.** The parent's children render too, like "Child rendered" in Lab B and "4A" in Lab D, unless the child is wrapped in `memo` and its props are the same.
3. **A context it reads changes.** Every `ContactCard` reads `ThemeContext`, so clicking Theme re-renders all cards even though they use `memo`.

## F. Finding an unnecessary render with the React DevTools Profiler

1. Install the **React Developer Tools** browser extension and run `npm run dev`.
2. Open DevTools → **Profiler** tab. In its settings (⚙), turn on **"Highlight updates when components render"** and **"Record why each component rendered"**.
3. Click the blue **record** button (●).
4. In Lab D, click **Parent count** 3 times, then stop recording.
5. Look at the flame chart for each commit. `StudentList` (4A) is coloured in every commit; hover it and it says **"The parent component rendered."** Its props never changed, so this render was **unnecessary**.
6. `Memo(StudentList)` (4B) is **grey** in the chart, meaning "did not render". `memo` removed the unnecessary render.
7. Do the same in the Contacts app: type in the search box, and the `ContactCard`s of contacts that stay in the list are grey because they are `memo` with the same props. Click Save on one contact and only that card renders.
