'use client';
import Image from 'next/image';
import React, { useContext, useState, useEffect } from 'react';
import { Button } from '../ui/button';
import Colors from '@/data/Colors';
import { UserDetailContext } from '@/context/UserDetailContext';
import Link from 'next/link';
import { Download, Rocket, DollarSign } from 'lucide-react';
import { useSidebar } from '../ui/sidebar';
import { usePathname } from 'next/navigation';
import { ActionContext } from '@/context/ActionContext';
import { useTheme } from 'next-themes';
import SignInDialog from './SignInDialog';

function Header() {
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const { action, setAction } = useContext(ActionContext);
  const { open, toggleSidebar } = useSidebar();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState('signIn'); // 'signIn' or 'signUp'

  useEffect(() => {
    setMounted(true);
  }, []);

  const onActionBtn = (actn) => {
    setAction({
      actionType: actn,
      timeStamp: Date.now(),
    });
  };

  const toggleThemeMode = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const handleSignInClick = () => {
    setDialogMode('signIn');
    setOpenDialog(true);
  };

  const handleGetStartedClick = () => {
    setDialogMode('signUp');
    setOpenDialog(true);
  };

  const logoSrc = mounted
    ? resolvedTheme === 'dark'
      ? '/logo-dark.png'
      : '/logo_light.png'
    : '/logo_light.png';

  return (
    <div
      className="h-16 p-4 flex justify-between items-center bg-none fixed z-50 w-full"
      // If your project has a `bg-none` utility you can also use:
      // className="h-16 p-4 flex justify-between items-center bg-none"
    >
      <Link href={'/'} className="w-[100px] flex items-center">
        {!open && (
          <Image
            src={logoSrc}
            alt="logo"
            width={100}
            height={40}
            className="object-contain"
          />
        )}
      </Link>

      {!userDetail?.name ? (
        <div className="flex gap-5">
          <Button variant="ghost" onClick={handleSignInClick}>
            Sign In
          </Button>
          <Button
            className="text-white"
            style={{ backgroundColor: Colors.BLUE }}
            onClick={handleGetStartedClick}
          >
            Get Started
          </Button>
        </div>
      ) : (
        <div className="flex gap-5 items-center">
          {pathname.includes('/workspace/') && (
            <>
              {/* Uncomment when needed */}
              {/* <Button variant="ghost" onClick={() => onActionBtn('export')}>
                <Download className="mr-2" /> Export
              </Button>
              <Button
                onClick={() => onActionBtn('deploy')}
                className="text-white"
                style={{ backgroundColor: Colors.BLUE }}
              >
                <Rocket className="mr-2" /> Deploy
              </Button> */}
            </>
          )}

          <Link href={'/pricing'}>
            <button className="border px-2 py-0.5 text-sm rounded-sm flex items-center gap-[2px]">
              <DollarSign className="w-4 h-4" />
              {userDetail?.token}
            </button>
          </Link>

          {userDetail && (
            <Image
              onClick={toggleSidebar}
              src={userDetail?.picture}
              alt="userImage"
              width={40}
              height={40}
              className="rounded-full cursor-pointer object-cover"
            />
          )}
        </div>
      )}

      <SignInDialog
        openDialog={openDialog}
        closeDialog={(v) => setOpenDialog(v)}
        mode={dialogMode}
      />
    </div>
  );
}

export default Header;