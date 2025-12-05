'use client';
import { Loader2Icon } from 'lucide-react';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import React, { useContext } from 'react';
import Colors from '@/data/Colors';

function ChatMessages({ messages, userDetail, loading }) {
  const getMessageClass = (role) => {
    const baseClass = "p-3 rounded-lg mb-2 flex gap-2 items-center justify-start leading-7";
    return role === 'user' 
      ? `${baseClass} bg-[#f4f3ee]`  // User: Light background
      : baseClass;  // AI: No background
  };

  const hasValidPicture = userDetail?.picture && typeof userDetail.picture === 'string' && userDetail.picture.trim() !== '';

  return (
    <div className="flex-1 overflow-y-scroll scrollbar-hide pl-10">
      {messages?.length > 0 && messages?.map((msg, index) => (
        <div
          key={index}
          className={getMessageClass(msg?.role)}
        >
          {msg?.role === 'user' && hasValidPicture && (
            <Image
              src={userDetail.picture}
              alt="userImage"
              width={35}
              height={35}
              className="rounded-full"
            />
          )}
          <ReactMarkdown className="flex flex-col">
            {msg?.content}
          </ReactMarkdown>
        </div>
      ))}
      {loading && (
        <div
          className="p-3 rounded-lg mb-2 flex gap-2 items-center justify-start"  // No background for AI loading
        >
          <Loader2Icon className="animate-spin" />
          <h2>Generating response...</h2>
        </div>
      )}
    </div>
  );
}

export default ChatMessages;