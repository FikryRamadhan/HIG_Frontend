// src/features/auth/api/auth.ts
import { AxiosError } from 'axios';
import api from '../../../app/services/api'; // Import the configured axios instance

interface LoginCredentials {
  email: string;
  password: string;
}

// Updated LoginResponse to reflect the expected object structure from the backend
interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: number; // Include id
    name: string;
    email: string;
  };
}

export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  try {
    const response = await api.post('/auth/login', credentials);
    
    // Expect response.data to be an object with success, message, token, and user details
    const { success, message } = response.data;
    const {token, user} = response.data.data;
    // Construct the user object to match what useAuthStore expects, omitting sensitive data like password
    const userForStore = user ? { id: user.id, name: user.name, email: user.email } : undefined;

    return {
      success,
      message,
      token,
      user: userForStore,
    };
  } catch (error: unknown) {
    // Handle specific error responses from the API
    const errorMessage = error instanceof AxiosError && error.response?.data?.message 
      ? error.response.data.message 
      : 'An unexpected error occurred during login.';
    return {
      success: false,
      message: errorMessage,
    };
  }
};
