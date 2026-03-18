const TTL = 24 * 60 * 60 * 1000; // 24 hours

export const saveUser = (user) => {
  const data = {
    name: user.displayName,
    email: user.email,
    expiry: Date.now() + TTL
  };
  localStorage.setItem("user", JSON.stringify(data));
};

export const getUser = () => {
  const data = JSON.parse(localStorage.getItem("user"));

  if (!data) return null;

  // TTL CHECK
  if (Date.now() > data.expiry) {
    localStorage.removeItem("user");
    return null;
  }

  return data;
};

export const clearUser = () => {
  localStorage.removeItem("user");
};