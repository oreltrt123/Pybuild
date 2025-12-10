'use client';
import { LogOut, Wallet } from 'lucide-react';
import React, { useContext } from 'react';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { UserDetailContext } from '@/context/UserDetailContext';

function SideBarFooter() {
  const router = useRouter();
  const { setUserDetail } = useContext(UserDetailContext);

  const options = [
    {
      name: 'My Subscription',
      icon: Wallet,
      path: '/pricing',
    },
    {
      name: 'Sign Out',
      icon: LogOut,
      action: 'logout',
    },
  ];

  const onOptionClick = (option) => {
    if (option?.path) {
      router.push(option.path);
      return;
    }

    if (option?.action === 'logout') {
      // Remove the stored user
      localStorage.removeItem('user');

      // Clear user detail from context
      setUserDetail(null);

      // Redirect to login page
      router.push('/');

      return;
    }
  };

  return (
    <div className="bg-white border-[#dededf] dark:border-[#565658c7] dark:bg-[#323235] p-2 border-t border-b">
      {options.map((option, index) => (
        <Button
          onClick={() => onOptionClick(option)}
          key={index}
          variant="ghost"
          className="w-full flex justify-start my-2 hover:bg-[#f4f3ee] dark:hover:bg-[#36363ac7] py-5 px-2"
        >
          <option.icon className="mr-2" />
          {option.name}
        </Button>
      ))}
    </div>
  );
}

export default SideBarFooter;
