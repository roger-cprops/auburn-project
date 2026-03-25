import { defineStore, acceptHMRUpdate } from 'pinia';
import type { Contact } from 'src/components/models';

const initializeContact = () => {
  const contactDefaut: Contact = {
    type: '',
    firstName: '',
    lastName: '',
    email: null,
    role: null,
    title: null,
    specialty: null,
    organization: null,
    phone: null,
    addressLine1: null,
    addressLine2: null,
    city: null,
    state: null,
    postalCode: null,
  };
  return contactDefaut;
};
export const useContactStore = defineStore('contact', {
  state: (): {
    contact: Contact;
    contacts: Contact[];
    contactsLoaded: boolean;
  } => ({
    contact: initializeContact(),
    contacts: [
      {
        type: 'Provider',
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@clinic.com',
        role: 'Physician',
        title: 'Dr.',
        specialty: 'Cardiology',
        organization: 'Heart Health Clinic',
        phone: '555-0101',
        addressLine1: '100 Main St',
        addressLine2: 'Suite 200',
        city: 'Auburn',
        state: 'AL',
        postalCode: '36830',
      },
      {
        type: 'Provider',
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane.doe@hospital.org',
        role: 'Nurse Practitioner',
        title: null,
        specialty: 'Family Medicine',
        organization: 'Auburn Medical Center',
        phone: '555-0102',
        addressLine1: '250 College St',
        addressLine2: null,
        city: 'Opelika',
        state: 'AL',
        postalCode: '36801',
      },
      {
        type: 'Admin',
        firstName: 'Robert',
        lastName: 'Johnson',
        email: 'rjohnson@admin.com',
        role: 'Administrator',
        title: 'Mr.',
        specialty: null,
        organization: 'Auburn Health System',
        phone: '555-0103',
        addressLine1: '500 University Dr',
        addressLine2: 'Bldg A',
        city: 'Auburn',
        state: 'AL',
        postalCode: '36832',
      },
      {
        type: 'Provider',
        firstName: 'Emily',
        lastName: 'Chen',
        email: 'echen@pediatrics.com',
        role: 'Physician',
        title: 'Dr.',
        specialty: 'Pediatrics',
        organization: 'Children First Clinic',
        phone: '555-0104',
        addressLine1: '75 Oak Ave',
        addressLine2: null,
        city: 'Montgomery',
        state: 'AL',
        postalCode: '36104',
      },
      {
        type: 'Vendor',
        firstName: 'Michael',
        lastName: 'Brown',
        email: 'mbrown@supplycorp.com',
        role: 'Sales Representative',
        title: 'Mr.',
        specialty: null,
        organization: 'MedSupply Corp',
        phone: '555-0105',
        addressLine1: '320 Commerce Blvd',
        addressLine2: 'Floor 3',
        city: 'Birmingham',
        state: 'AL',
        postalCode: '35203',
      },
    ],
    contactsLoaded: false,
  }),

  getters: {
    contactsByType(): (type: string) => Contact[] {
      return (type: string) => {
        return this.contacts.filter((contact) => contact.type === type);
      };
    },
  },

  actions: {
    setContact(contact: Contact) {
      this.contact = contact;
    },
  },
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useContactStore, import.meta.hot));
}
