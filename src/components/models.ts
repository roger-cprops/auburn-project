export interface Contact {
  type: string;
  firstName: string;
  lastName: string;
  email: string | null;
  role: string | null;
  title: string | null;
  specialty: string | null;
  organization: string | null;
  phone: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
}
