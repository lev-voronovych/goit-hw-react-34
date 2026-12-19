import { Contact } from "../Contact/Contact";

export const ContactList = ({ contacts, onDelete }) => (
  <ul className="contact-list">
    {contacts.map((contact) => (
      <Contact key={contact.id} contact={contact} onDelete={onDelete} />
    ))}
    {contacts.length === 0 && <li className="empty-list">No contacts found.</li>}
  </ul>
);