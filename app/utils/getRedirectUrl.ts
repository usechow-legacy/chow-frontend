const getRedirectUrl = (url: string, redirectTo: string | undefined) => {
  if (!redirectTo) {
    return url;
  }

  if (url.includes('?')) {
    const params = new URLSearchParams([['redirectTo', redirectTo]]);
    return `${url}&${params}`;
  }

  const params = new URLSearchParams([['redirectTo', redirectTo]]);
  return `${url}?${params}`;
};

export default getRedirectUrl;
