const getRedirectUrl = (url: string, redirectTo: string | undefined) => {
  if (!redirectTo) {
    return url;
  }

  const params = new URLSearchParams([["redirectTo", redirectTo]]);
  return `${url}?${params}`;
};

export default getRedirectUrl;
