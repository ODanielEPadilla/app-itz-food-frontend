export function getLogoutOptions() {
  return {
    logoutParams: {
      returnTo: `${window.location.origin}/`,
    },
  };
}
