import React, { useContext } from 'react';
import Image from 'next/image';
import { UserDetailContext } from '@/context/UserDetailContext';
import { Moon, Sun } from 'lucide-react';
import { Button } from '../ui/button';
import { useTheme } from 'next-themes';

function Emailimg() {
  const { userDetail } = useContext(UserDetailContext);
  const { resolvedTheme, setTheme } = useTheme();

  const toggleThemeMode = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  if (!userDetail) {
    return (
      <div className="flex items-center justify-center p-4 border-t border-gray-200 bg-white">
        <p className="text-sm text-gray-500">Not logged in</p>
      </div>
    );
  }

  return (
    <div className="flex items-center p-5">
      <div className="flex items-center space-x-3 mb-2">
        <Image
          src={userDetail.picture || '/default-avatar.png'} // Fallback to default if no picture
          alt="User Avatar"
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">{userDetail.name || 'User'}</p>
          <p className="text-xs text-gray-500">{userDetail.email}</p> {/* Assumes userDetail has email from Google auth */}
        </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleThemeMode}
            className="h-8 w-8"
          >
            <Moon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:rotate-180 dark:scale-0" />
            <Sun className="absolute h-[1.2rem] w-[1.2rem] rotate-180 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
      </div>
    </div>
  );
}

export default Emailimg;