import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Dashboard = () => {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-h1">Dashboard</h1>
          <Button onClick={handleSignOut} variant="outline">
            Sign Out
          </Button>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Welcome to your dashboard!</CardTitle>
            <CardDescription>
              You're successfully authenticated.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              User email: {user?.email}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;