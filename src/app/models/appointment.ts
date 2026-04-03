/**
 * Data model for the Appointment Booking form (Example 2).
 */
export interface Appointment {
  name: string;
  date: string;
  notes: string;
  /** When true, the user must provide a reason for the urgency */
  urgent: boolean;
  urgentReason: string;
}

export const emptyAppointment: Appointment = {
  name: '',
  date: '',
  notes: '',
  urgent: false,
  urgentReason: '',
};
