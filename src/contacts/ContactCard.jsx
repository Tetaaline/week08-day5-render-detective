import { memo } from "react"

function ContactCard({ contact }) {
  console.log("ContactCard rendered:", contact.name)

  return (
    <li className="flex items-center justify-between rounded border p-3">
      <div>
        <p className="font-semibold">{contact.name}</p>
        <p className="text-sm opacity-75">
          {contact.phone} · {contact.city}
        </p>
      </div>
      {contact.saved && <span className="text-sm">★ Saved</span>}
    </li>
  )
}

export default memo(ContactCard)
