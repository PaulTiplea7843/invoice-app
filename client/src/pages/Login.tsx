import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import apiClient from '../api/axios'; // Our configured Axios instance
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

// UI components from Shadcn
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Define the shape of our form data
type LoginFormInputs = z.infer<typeof loginSchema>;


// Define the expected API response
type AuthResponse = {
  access_token: string;
};

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(1, { message: "Password is required" }), // In a real app, you'd have min length
});

const LoginPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }} = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema), // Connect Zod to react-hook-form
});

  // The mutation function that will be called on form submission
  const loginMutation = useMutation<AuthResponse, Error, LoginFormInputs>({
    mutationFn: (credentials) =>
      apiClient.post('/api/auth/login', credentials).then(res => res.data),

    onSuccess: (data) => {
      // On success, we could store the token. For this test, we'll just navigate.
      // A more robust solution would use cookies or localStorage.
      localStorage.setItem('access_token', data.access_token);
      navigate('/invoices'); // Redirect to the invoices page
    },
    onError: (error) => {
      // Handle login errors (e.g., show a notification)
      console.error('Login failed:', error.message);
      alert('Login failed! Please check your credentials.');
    },
  });

  // The handler that connects the form to our mutation
  const onSubmit = (data: LoginFormInputs) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
        </CardHeader>
        <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="user@example.com"
              {...register('email')}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              {...register('password')}
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? 'Logging in...' : 'Login'}
          </Button>
        </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;