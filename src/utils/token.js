export const getToken = () => sessionStorage.getItem("token");

export const setToken = (token, role) => {
  sessionStorage.setItem("token", token);
  sessionStorage.setItem("role", role);
};

export const getRole = () => sessionStorage.getItem("role");

export const logout = () => {
  sessionStorage.clear();
};
