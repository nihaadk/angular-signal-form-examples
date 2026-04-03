/**
 * Data model for the Feedback form (Example 3).
 */
export interface Feedback {
  name: string;
  subject: string;
  message: string;
}

export const emptyFeedback: Feedback = {
  name: '',
  subject: '',
  message: '',
};
