<template>
  <div class="q-pa-md">
    <q-table
      :rows="contactList"
      :columns="columns"
      row-key="email"
      no-caps
      size="1.8rem"
      bordered
      :rows-per-page-options="[10, 20, 50]"
      @row-dblclick="onRowDblClick"
    >
      <template #top>
        <div class="q-table__title">Contacts</div>
        <q-space />
        <q-btn color="primary" icon="add" label="New Contact" @click="onAddNew" />
      </template>
    </q-table>

    <q-dialog v-model="dialogOpen" persistent>
      <q-card style="min-width: 700px; max-width: 800px">
        <q-card-section class="bg-primary text-white q-py-md">
          <div class="text-h6">
            <q-icon name="person" class="q-mr-sm" />
            Contact Details
          </div>
        </q-card-section>

        <q-separator />

        <q-card-section class="q-pt-lg q-px-lg" style="max-height: 70vh; overflow-y: auto">
          <!-- Personal Info -->
          <div class="text-subtitle1 text-weight-medium q-mb-md">
            <q-icon name="badge" class="q-mr-xs" color="primary" />
            Personal Information
          </div>
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-input v-model="editContact.title" label="Title" outlined stack-label />
            </div>
            <div class="col-6">
              <q-input v-model="editContact.type" label="Type" outlined stack-label />
            </div>
            <div class="col-6">
              <q-input v-model="editContact.firstName" label="First Name" outlined stack-label />
            </div>
            <div class="col-6">
              <q-input v-model="editContact.lastName" label="Last Name" outlined stack-label />
            </div>
          </div>

          <q-separator class="q-my-lg" />

          <!-- Professional Info -->
          <div class="text-subtitle1 text-weight-medium q-mb-md">
            <q-icon name="work" class="q-mr-xs" color="primary" />
            Professional Information
          </div>
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-select
                v-model="editContact.role"
                :options="roleOptions"
                label="Role"
                outlined
                stack-label
                emit-value
                map-options
                clearable
              />
            </div>
            <div class="col-6">
              <q-select
                v-model="editContact.specialty"
                :options="specialtyOptions"
                label="Specialty"
                outlined
                stack-label
                emit-value
                map-options
                clearable
              />
            </div>
            <div class="col-12">
              <q-input
                v-model="editContact.organization"
                label="Organization"
                outlined
                stack-label
              />
            </div>
          </div>

          <q-separator class="q-my-lg" />

          <!-- Contact Info -->
          <div class="text-subtitle1 text-weight-medium q-mb-md">
            <q-icon name="contact_phone" class="q-mr-xs" color="primary" />
            Contact Information
          </div>
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-input v-model="editContact.email" label="Email" outlined stack-label />
            </div>
            <div class="col-6">
              <q-input v-model="editContact.phone" label="Phone" outlined stack-label />
            </div>
          </div>

          <q-separator class="q-my-lg" />

          <!-- Address -->
          <div class="text-subtitle1 text-weight-medium q-mb-md">
            <q-icon name="location_on" class="q-mr-xs" color="primary" />
            Address
          </div>
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-input
                v-model="editContact.addressLine1"
                label="Address Line 1"
                outlined
                stack-label
              />
            </div>
            <div class="col-12">
              <q-input
                v-model="editContact.addressLine2"
                label="Address Line 2"
                outlined
                stack-label
              />
            </div>
            <div class="col-5">
              <q-input v-model="editContact.city" label="City" outlined stack-label />
            </div>
            <div class="col-4">
              <q-select
                v-model="editContact.state"
                :options="stateOptions"
                label="State"
                outlined
                stack-label
                emit-value
                map-options
                clearable
              />
            </div>
            <div class="col-3">
              <q-input v-model="editContact.postalCode" label="Postal Code" outlined stack-label />
            </div>
          </div>
        </q-card-section>

        <q-separator />

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancel" color="grey" @click="dialogOpen = false" />
          <q-btn unelevated label="Save" color="primary" icon="save" @click="onSave" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import type { QTableColumn } from 'quasar';
import type { Contact } from './models';
import { useContactStore } from '../stores/contact-store';

const contactStore = useContactStore();

const contactList = computed(() => contactStore.contacts);

const dialogOpen = ref(false);
const editContact = reactive<Contact>({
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
});

const columns: QTableColumn[] = [
  { name: 'type', label: 'Type', field: 'type', align: 'left', sortable: true },
  { name: 'firstName', label: 'First Name', field: 'firstName', align: 'left', sortable: true },
  { name: 'lastName', label: 'Last Name', field: 'lastName', align: 'left', sortable: true },
  { name: 'email', label: 'Email', field: 'email', align: 'left', sortable: true },
  { name: 'role', label: 'Role', field: 'role', align: 'left', sortable: true },
  { name: 'specialty', label: 'Specialty', field: 'specialty', align: 'left', sortable: true },
  {
    name: 'organization',
    label: 'Organization',
    field: 'organization',
    align: 'left',
    sortable: true,
  },
  { name: 'phone', label: 'Phone', field: 'phone', align: 'left' },
];

const roleOptions = [
  'Physician',
  'Nurse Practitioner',
  'Physician Assistant',
  'Registered Nurse',
  'Administrator',
  'Sales Representative',
];

const specialtyOptions = [
  'Cardiology',
  'Dermatology',
  'Family Medicine',
  'Internal Medicine',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'Surgery',
];

const stateOptions = [
  'AL',
  'AK',
  'AZ',
  'AR',
  'CA',
  'CO',
  'CT',
  'DE',
  'FL',
  'GA',
  'HI',
  'ID',
  'IL',
  'IN',
  'IA',
  'KS',
  'KY',
  'LA',
  'ME',
  'MD',
  'MA',
  'MI',
  'MN',
  'MS',
  'MO',
  'MT',
  'NE',
  'NV',
  'NH',
  'NJ',
  'NM',
  'NY',
  'NC',
  'ND',
  'OH',
  'OK',
  'OR',
  'PA',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UT',
  'VT',
  'VA',
  'WA',
  'WV',
  'WI',
  'WY',
];

function onRowDblClick(evt: Event, row: Contact) {
  Object.assign(editContact, row);
  dialogOpen.value = true;
}

function onAddNew() {
  Object.assign(editContact, {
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
  });
  dialogOpen.value = true;
}

function onSave() {
  contactStore.setContact({ ...editContact });
  dialogOpen.value = false;
}
</script>

<style lang="scss" scoped>
.add-button {
  border-radius: 7rem;
  height: 3rem;
  width: 17rem;
}
</style>
