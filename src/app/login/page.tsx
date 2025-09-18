import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CourseHubLogo } from '@/components/icons';

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4">
            <CourseHubLogo className="h-8 w-8 text-primary" />
            <p className="text-2xl font-bold ml-2">CourseHub</p>
          </div>
          <CardTitle className="text-2xl">Welcome</CardTitle>
          <CardDescription>
            This is a demo. Authentication is not implemented.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-center text-muted-foreground">
            To simulate different user roles, you can change the{' '}
            <code className="bg-muted px-1 py-0.5 rounded-sm">
              MOCK_ROLE
            </code>{' '}
            variable in{' '}
            <code className="bg-muted px-1 py-0.5 rounded-sm">
              src/lib/auth.ts
            </code>
            .
          </p>
          <Button className="w-full" asChild>
            <Link href="/">Go to Dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
