import { memo, useContext } from "react"
import { ThemeContext } from "./ThemeContext.js"

function ContactCard({ contact, onToggleSaved }) {
  const theme = useContext(ThemeContext)
  console.log("ContactCard rendered:", contact.name)

  const cardClass = theme === "dark" ? "border-gray-600 bg-gray-700" : "border-gray-200 bg-white"

  return (
    <li className={`flex items-center justify-between rounded border p-3 ${cardClass}`}>
      <div>
        <p className="font-semibold">{contact.name}</p>
        <p className="text-sm opacity-75">
          {contact.phone} · {contact.city}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onToggleSaved(contact.id)}
        aria-pressed={contact.saved}
        className="rounded bg-yellow-400 px-3 py-1 text-sm text-gray-900"
      >
        {contact.saved ? "★ Unsave" : "☆ Save"}
      </button>
    </li>
  )
}

export default memo(ContactCard)
