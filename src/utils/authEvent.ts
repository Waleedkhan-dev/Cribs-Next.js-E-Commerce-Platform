export const emitAuthEvent = () => {
  window.dispatchEvent(new Event('auth-update'));
};
