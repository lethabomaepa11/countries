"use client";
import { getAxiosInstance } from "@/utils/axiosInstance";
import { useContext, useReducer } from "react";
import { AuthReducer } from "./reducer";
import { INITIAL_STATE } from "./context";
import {
  loginError,
  loginPending,
  loginSuccess,
  registerError,
  registerPending,
  registerSuccess,
  logoutError,
  logoutPending,
  logoutSuccess,
} from "./actions";
import { AuthStateContext, AuthActionContext } from "./context";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const instance = getAxiosInstance();
  const [state, dispatch] = useReducer(AuthReducer, INITIAL_STATE);

  const login = async (email: string, password: string) => {
    dispatch(loginPending());

    await instance
      .post("/auth/login", { email, password })
      .then((response) => {
        dispatch(loginSuccess(response.data));
      })
      .catch((error) => {
        dispatch(loginError());
      });
  };

  const register = async (email: string, password: string, name?: string) => {
    dispatch(registerPending());

    await instance
      .post("/auth/register", { email, password, name })
      .then((response) => {
        dispatch(registerSuccess(response.data));
      })
      .catch((error) => {
        dispatch(registerError());
      });
  };

  const logout = async () => {
    dispatch(logoutPending());

    await instance
      .post("/auth/logout")
      .then(() => {
        dispatch(logoutSuccess());
      })
      .catch((error) => {
        dispatch(logoutError());
      });
  };

  return (
    <AuthStateContext.Provider value={state}>
      <AuthActionContext.Provider value={{ login, register, logout }}>
        {children}
      </AuthActionContext.Provider>
    </AuthStateContext.Provider>
  );
};

export const useAuthState = () => {
  const context = useContext(AuthStateContext);
  if (!context) {
    throw new Error("useAuthState must be used within an AuthProvider");
  }
  return context;
};

export const useAuthAction = () => {
  const context = useContext(AuthActionContext);
  if (!context) {
    throw new Error("useAuthAction must be used within an AuthProvider");
  }
  return context;
};
