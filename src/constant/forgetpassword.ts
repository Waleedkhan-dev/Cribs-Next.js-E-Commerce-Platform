export interface ForgetPasswordData {
  logo?: string;
  title: string;
  emailLabel: string;
  newPasswordLabel: string;
  confirmPasswordLabel: string;
  checkboxLabel: string;
  buttonText: string;
}

export const forgetPasswordData: ForgetPasswordData = {
  title: 'Change Password',
  emailLabel: 'Your email',
  newPasswordLabel: 'New Password',
  confirmPasswordLabel: 'Confirm password',
  checkboxLabel: 'I accept the Terms and Conditions',
  buttonText: 'Reset password',
};
