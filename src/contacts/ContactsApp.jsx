import { useCallback, useState } from "react"
import Card from "../components/Card.jsx"
import ContactList from "./ContactList.jsx"
import { ThemeContext } from "./ThemeContext.js"
import { initialContacts } from "../data/contacts.js"

function ContactsApp() {
  const [contacts, setContacts] = useState(initialContacts)
  const [search, setSearch] = useState("")
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [theme, setTheme] = useState("light")

  // useCallback keeps the same function between renders, so memo ContactCard isn't re-rendered
  // just because it got a "new" function. The updater form means we don't need contacts as a dependency.
  const toggleSaved = useCallback((id) => {
    setContacts((current) =>
      current.map((contact) => (contact.id === id ? { ...contact, saved: !contact.saved } : contact))
    )
  }, [])

  const query = search.trim().toLowerCase()
  const visibleContacts = contacts
    .filter((contact) => contact.name.toLowerCase().includes(query))
    .filter((contact) => !favoritesOnly || contact.saved)

  const panelClass = theme === "dark" ? "bg-gray-800 text-white" : "bg-gray-50 text-gray-800"

  return (
    <Card title="E. Contacts">
      <ThemeContext value={theme}>
        <div className={`rounded p-3 ${panelClass}`}>
          <div className="mb-3 flex flex-wrap items-end gap-3">
            <label className="flex flex-col gap-1 text-sm">
              Search
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="rounded border bg-white p-2 text-gray-800"
              />
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={favoritesOnly}
                onChange={(event) => setFavoritesOnly(event.target.checked)}
              />
              Favorites only
            </label>
            <button
              type="button"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="rounded bg-gray-600 px-3 py-1 text-white"
            >
              Theme: {theme}
            </button>
          </div>

          {visibleContacts.length === 0 ? (
            <p className="rounded p-3 opacity-75">No contacts found.</p>
          ) : (
            <ContactList contacts={visibleContacts} onToggleSaved={toggleSaved} />
          )}
        </div>
      </ThemeContext>
    </Card>
  )
}

export default ContactsApp
