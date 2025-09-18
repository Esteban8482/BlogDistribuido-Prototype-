import Link from 'next/link';
import { UserNav } from './user-nav';
import { CourseHubLogo } from './icons';
import type { User } from '@/lib/types';

interface AppHeaderProps {
  user: User | null;
}

export function AppHeader({ user }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-8 flex items-center">
          <CourseHubLogo className="h-6 w-6 text-primary" />
          <span className="ml-2 hidden font-bold sm:inline-block">
            CourseHub
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end">
          <UserNav user={user} />
        </div>
      </div>
    </header>
  );
}
