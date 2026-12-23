import api from "./api";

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
