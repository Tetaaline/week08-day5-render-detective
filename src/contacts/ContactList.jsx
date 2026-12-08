import ContactCard from "./ContactCard.jsx"

function ContactList({ contacts, onToggleSaved }) {
  console.log("ContactList rendered")

  return (
    <ul className="space-y-2">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} onToggleSaved={onToggleSaved} />
      ))}
    </ul>
  )
}

export default ContactList
