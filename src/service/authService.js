import api from "../utils/axiosInstance";
import { tokenService } from "../utils/tokenService";

const authService = {
  login: async (customerId) => {
    try {
      const res = await api.post("/login", { customerId });

      const { accessToken, refreshToken } = res.data;

      // store tokens
      tokenService.setAccessToken(accessToken);
      tokenService.setRefreshToken(refreshToken);

      return res.data;
    } catch (error) {
      throw error?.response?.data || { message: "Login failed" };
    }
  },

  logout: () => {
    tokenService.clearAll();
  },
};

export default authService;