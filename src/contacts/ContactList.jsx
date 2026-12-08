import ContactCard from "./ContactCard.jsx"

function ContactList({ contacts }) {
  console.log("ContactList rendered")

  return (
    <ul className="space-y-2">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </ul>
  )
}

export default ContactList
