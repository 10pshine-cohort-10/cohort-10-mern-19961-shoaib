import api from "./api";
import type { User } from "../types/auth.types";

// Signup
type SignupPayload = {
  name: string;
  email: string;
  password: string;
};

type SignupResponse = {
  status: string;
  message: string;
};

export const registerUser = async (
  payload: SignupPayload,
): Promise<SignupResponse> => {
  const response = await api.post<SignupResponse>("/users/signup", payload);

  return response.data;
};

// Login
type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  status: string;
  message: string;
};

export const loginUser = async (
  payload: LoginPayload,
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/users/login", payload);

  return response.data;
};

// Get Current User
type CurrentUserResponse = {
  status: string;
  data: {
    user: User;
  };
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get<CurrentUserResponse>("/users/me");

  return response.data.data.user;
};

// Logout
type LogoutResponse = {
  status: string;
  message: string;
};

export const logoutUser = async (): Promise<LogoutResponse> => {
  const response = await api.post<LogoutResponse>("/users/logout");

  return response.data;
};
