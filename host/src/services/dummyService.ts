import { baseAxios } from "./axiosInstance";
import { getHttpService } from "./httpService";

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

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

class DummyService {
  private readonly http = getHttpService(baseAxios);

  async login(data: LoginCredentials) {
    const response = await this.http.post<LoginResponse>({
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

  async getQuotes(limit: number, signal?: AbortSignal) {
    const { quotes } = await this.http.get<{ quotes: Quote[] }>({
      url: "/quotes",
      params: { limit },
      signal,
    });

    return quotes;
  }
}

export const dummyService = new DummyService();
