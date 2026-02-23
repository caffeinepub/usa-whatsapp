import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Contact {
  principal: string;
  name: string;
}

interface ContactsStore {
  contacts: Contact[];
  addContact: (name: string, principal: string) => void;
  getContactName: (principal: string) => string;
}

export const useContacts = create<ContactsStore>()(
  persist(
    (set, get) => ({
      contacts: [],
      addContact: (name: string, principal: string) => {
        set((state) => {
          const exists = state.contacts.some((c) => c.principal === principal);
          if (exists) {
            return state;
          }
          return {
            contacts: [...state.contacts, { principal, name }],
          };
        });
      },
      getContactName: (principal: string) => {
        const contact = get().contacts.find((c) => c.principal === principal);
        return contact?.name || principal.slice(0, 8) + '...';
      },
    }),
    {
      name: 'usa-whatsapp-contacts',
    }
  )
);
