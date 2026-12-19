export const Contact = ({ contact, onDelete }) => (
  <li className="contact-item">
    <span>
      {contact.name}: {contact.number}
    </span>
    <button type="button" onClick={() => onDelete(contact.id)}>
      Delete
    </button>
  </li>
);
