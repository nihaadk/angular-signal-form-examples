/**
 * User profile model used by Example 7 (Async Validators).
 */
export interface UserProfile {
  username: string;
  displayName: string;
  bio: string;
}

export const emptyUserProfile: UserProfile = {
  username: '',
  displayName: '',
  bio: '',
};
