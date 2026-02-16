/**
 * Patient Model
 * Represents a patient in the medical system with comprehensive demographic and contact information
 */

export interface Patient {
  id: string;
  mrn: string; // Medical Record Number
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  contactNumber: string;
  email: string;
  address: Address;
  emergencyContact: EmergencyContact;
  registrationDate: Date;
  lastVisitDate?: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phoneNumber: string;
}
