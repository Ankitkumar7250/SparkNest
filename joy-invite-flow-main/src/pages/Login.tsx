import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

export default function Login() {
  const { login, register, registerOwner, lastError } = useAuth();
  const navigate = useNavigate();

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [ownerSecret, setOwnerSecret] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPass) { toast.error('Fill in all fields'); return; }
    setIsLoading(true);
    const success = await login(loginEmail, loginPass);
    setIsLoading(false);
    if (success) {
      toast.success('Welcome back!');
      setLoginEmail('');
      setLoginPass('');
      navigate('/');
    } else {
      toast.error(lastError || 'Invalid email or password');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPass) { toast.error('Fill in all fields'); return; }
    if (regPass.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setIsLoading(true);
    const success = await register(regName, regEmail, regPass);
    setIsLoading(false);
    if (success) {
      toast.success('Account created! Welcome to SparkNest');
      setRegName('');
      setRegEmail('');
      setRegPass('');
      setOwnerSecret('');
      navigate('/');
    } else {
      toast.error(lastError || 'Registration failed. Please try again.');
    }
  };

  const handleOwnerRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPass || !ownerSecret) { toast.error('Fill in all fields including owner key'); return; }
    if (regPass.length < 6) { toast.error('Password must be at least 6 characters'); return; }

    const success = await registerOwner(regName, regEmail, regPass, ownerSecret);
    if (success) {
      toast.success('System administrator registered!');
      setRegName('');
      setRegEmail('');
      setRegPass('');
      setOwnerSecret('');
      navigate('/admin');
    } else {
      toast.error(lastError || 'System admin registration failed.');
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to SparkNest</CardTitle>
          <CardDescription>Sign in or create a new account</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login">
            <TabsList className="w-full">
              <TabsTrigger value="login" className="flex-1">Login</TabsTrigger>
              <TabsTrigger value="register" className="flex-1">Register</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="mt-4 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email</Label>
                  <Input id="login-email" type="email" placeholder="you@example.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-pass">Password</Label>
                  <Input id="login-pass" type="password" placeholder="••••••••" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Signing In..." : "Sign In"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register">
              <form className="mt-4 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-name">Full Name</Label>
                  <Input id="reg-name" placeholder="Your name" value={regName} onChange={(e) => setRegName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-email">Email</Label>
                  <Input id="reg-email" type="email" placeholder="you@example.com" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-pass">Password</Label>
                  <Input id="reg-pass" type="password" placeholder="At least 6 characters" value={regPass} onChange={(e) => setRegPass(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="owner-secret">System Administrator Key (optional)</Label>
                  <Input id="owner-secret" placeholder="Enter system admin secret" value={ownerSecret} onChange={(e) => setOwnerSecret(e.target.value)} />
                </div>
                <div className="grid gap-2">
                  <Button type="submit" className="w-full" onClick={handleRegister} disabled={isLoading}>
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </Button>
                  <Button type="button" className="w-full" onClick={handleOwnerRegister}>Register as System Admin</Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
