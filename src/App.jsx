import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ContactForm } from "./components/ContactForm/ContactForm";
import { ContactList } from "./components/ContactList/ContactList";
import { Filter } from "./components/Filter/Filter";
import {
  addContact,
  deleteContact,
  fetchContacts,
} from "./redux/contactsOperations";
import {
  selectContacts,
  selectError,
  selectFilter,
  selectIsLoading,
} from "./redux/selectors";
import { setFilter } from "./redux/contactsSlice";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectFilter);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const filteredContacts = useMemo(() => {
    const normalizedFilter = filter.trim().toLowerCase();
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(normalizedFilter)
    );
  }, [contacts, filter]);

  const handleAddContact = (newContact) => {
    const normalizedName = newContact.name.trim().toLowerCase();
    const isDuplicate = contacts.some(
      (contact) => contact.name.trim().toLowerCase() === normalizedName
    );

    if (isDuplicate) {
      window.alert(`${newContact.name} is already in contacts.`);
      return null;
    }

    return dispatch(addContact(newContact));
  };

  return (
    <main className="phonebook">
      <h1>Phonebook</h1>
      <ContactForm onAddContact={handleAddContact} />

      <h2>Contacts</h2>
      <Filter value={filter} onChange={(value) => dispatch(setFilter(value))} />
      {isLoading && <p className="status">Loading contacts...</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <ContactList contacts={filteredContacts} onDelete={ (id) => dispatch(deleteContact(id)) } />
    </main>
  );
}

export default App;
