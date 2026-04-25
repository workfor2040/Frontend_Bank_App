const ACCESS_TOKEN = "accessToken";
const REFRESH_TOKEN = "refreshToken";

export const tokenService = {
  getAccessToken: () => sessionStorage.getItem(ACCESS_TOKEN),
  setAccessToken: (token) => sessionStorage.setItem(ACCESS_TOKEN, token),

  getRefreshToken: () => localStorage.getItem(REFRESH_TOKEN),
  setRefreshToken: (token) => localStorage.setItem(REFRESH_TOKEN, token),

  clearAll: () => {
    sessionStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem(REFRESH_TOKEN);
  },
};