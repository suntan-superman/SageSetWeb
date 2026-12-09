export function useAuth() {
  return {
    user: { uid: 'pw-sfqa-synthetic-member', displayName: 'Regression Member' },
    userData: { firstName: 'Regression', accountFlags: { demo: true }, metrics: {} },
    refreshUserData: async () => ({}),
    logout: () => {},
  };
}
