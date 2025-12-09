// src/features/auth/pages/LoginPage.tsx
import React, { useState } from 'react';
import { useAuthStore } from '../../../app/store/auth';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils'; // Import cn for conditional class names
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'; // Import Alert components

const LoginPage: React.FC = () => {
  const authLogin = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const validateForm = () => {
    let isValid = true;
    setEmailError(null);
    setPasswordError(null);

    if (!email) {
      setEmailError('Email is required.');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Email is invalid.');
      isValid = false;
    }

    if (!password) {
      setPasswordError('Password is required.');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); // Clear previous API errors

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await loginUser({ email, password });
      console.log('Login response:', response); // Debug log
      if (response.success && response.token && response.user) {
        authLogin(response.token, response.user); // Update auth store with token and user
        navigate('/dashboard'); // Redirect to dashboard
      } else {
        setError(response.message); // Set API error message
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Column: Login Form */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-8 bg-white">
        <Card className="w-full max-w-md border-none shadow-none">
          <CardHeader>
            <CardTitle className="text-3xl text-center">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && ( // Display Alert when there's an API error
              <Alert variant="destructive" className="mb-4">
                <AlertTitle>Login Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@example.com"
                  className={cn({ 'border-red-500': emailError })}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null); // Clear error on change
                    if (error) setError(null); // Clear API error on input change
                  }}
                />
                {emailError && <p className="text-sm text-red-500">{emailError}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  className={cn({ 'border-red-500': passwordError })}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError(null); // Clear error on change
                    if (error) setError(null); // Clear API error on input change
                  }}
                />
                {passwordError && <p className="text-sm text-red-500">{passwordError}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Right Column: Image/Logo */}
      <div className="hidden lg:flex flex-1 items-center justify-center bg-gray-100 p-8">
        <img
          src="/assets/logo.png" // Path to your logo
          alt="Company Logo"
          className="max-w-full h-auto object-contain"
        />
      </div>
    </div>
  );
};

export default LoginPage;