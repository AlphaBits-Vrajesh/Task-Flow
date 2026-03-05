import api from "../api/axios";
import { loginSuccess, logoutSuccess } from "../authSlice";

export const login = (userData) => (dispatch) => {
  dispatch(loginSuccess(userData));
};

export const logout = () => async (dispatch) => {
  try {
    await api.post("/users/logout");
  } catch (err) {
    console.error(err);
  } finally {
    dispatch(logoutSuccess());
  }
};
