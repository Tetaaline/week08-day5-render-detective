import { useState } from "react"
import Card from "../components/Card.jsx"
import ContactList from "./ContactList.jsx"
import { initialContacts } from "../data/contacts.js"

function ContactsApp() {
  const [contacts] = useState(initialContacts)
  const [search, setSearch] = useState("")
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  const query = search.trim().toLowerCase()
  const visibleContacts = contacts
    .filter((contact) => contact.name.toLowerCase().includes(query))
    .filter((contact) => !favoritesOnly || contact.saved)

  return (
    <Card title="E. Contacts">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <label className="flex flex-col gap-1 text-sm">
          Search
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="rounded border p-2"
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={favoritesOnly} onChange={(event) => setFavoritesOnly(event.target.checked)} />
          Favorites only
        </label>
      </div>

      {visibleContacts.length === 0 ? (
        <p className="rounded bg-gray-50 p-3 text-gray-600">No contacts found.</p>
      ) : (
        <ContactList contacts={visibleContacts} />
      )}
    </Card>
  )
}

export default ContactsApp
