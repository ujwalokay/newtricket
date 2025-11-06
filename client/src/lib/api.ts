import { apiRequest } from "./queryClient";

export const authApi = {
  signup: async (data: { email: string; password: string; fullName: string }) => {
    return await apiRequest("POST", "/api/auth/signup", data);
  },

  login: async (data: { email: string; password: string }) => {
    return await apiRequest("POST", "/api/auth/login", data);
  },

  logout: async () => {
    return await apiRequest("POST", "/api/auth/logout");
  },

  getMe: async () => {
    return await apiRequest("GET", "/api/auth/me");
  },

  changePassword: async (data: { currentPassword: string; newPassword: string }) => {
    return await apiRequest("POST", "/api/auth/change-password", data);
  },
};

export const registrationApi = {
  create: async (data: any) => {
    return await apiRequest("POST", "/api/registrations", data);
  },

  getAll: async () => {
    return await apiRequest("GET", "/api/registrations");
  },

  getById: async (id: string) => {
    return await apiRequest("GET", `/api/registrations/${id}`);
  },

  confirmPayment: async (id: string) => {
    return await apiRequest("POST", `/api/registrations/${id}/payment`);
  },
};

export const ticketApi = {
  getAll: async () => {
    return await apiRequest("GET", "/api/tickets");
  },

  getByRegistrationId: async (registrationId: string) => {
    return await apiRequest("GET", `/api/tickets/${registrationId}`);
  },
};
