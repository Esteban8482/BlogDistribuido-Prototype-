import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NewPostPage() {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all posts
        </Link>
      </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">
            Create New Post
          </CardTitle>
          <CardDescription>
            Share an announcement or new resources with your students.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-semibold">Form Not Implemented</h3>
            <p className="text-muted-foreground mt-2">
              This is where the form to create a new post would be.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
