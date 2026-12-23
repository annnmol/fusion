import { baseAxios } from "./axiosInstance";
import { getHttpService } from "./httpService";

const http = getHttpService(baseAxios);

interface LoginCredentials {
  username: string;
  password: string;
}

interface LoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  accessToken: string;
  refreshToken: string;
}

export async function login(data: LoginCredentials) {
  const response = await http.post<LoginResponse>({
    url: "/auth/login",
    data: { ...data, credentials: true },
  });

  return {
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
    user: {
      id: String(response.id),
      username: response.username,
      email: response.email,
      firstName: response.firstName,
      lastName: response.lastName,
    },
  };
}
