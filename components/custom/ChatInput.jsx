'use client';
import { ArrowRight, Link } from 'lucide-react';
import Image from 'next/image';
import Lookup from '@/data/Lookup';
import React from 'react';

function ChatInput({ 
  value, 
  onChange, 
  onSend, 
  placeholder = Lookup.INPUT_PLACEHOLDER,
  showAvatar = false,
  avatarSrc,
  onAvatarClick 
}) {
  const inputDiv = (
    <div className="p-5 border rounded-xl max-w-2xl w-full mt-3 bg-white">
      <div className="flex gap-2">
        <textarea
          placeholder={placeholder}
          className="outline-none bg-white w-full h-32 max-h-56 resize-none"
          value={value}
          onChange={onChange}
        />
        {value && (
          <ArrowRight
            onClick={() => onSend(value)}
            className="bg-blue-500 text-white p-2 w-10 h-10 rounded-md cursor-pointer"
          />
        )}
      </div>
    </div>
  );

  if (showAvatar && avatarSrc) {
    return (
      <div className="flex gap-2 items-end">
        <Image
          src={avatarSrc}
          alt="userImage"
          width={30}
          height={30}
          className="rounded-full cursor-pointer"
          onClick={onAvatarClick}
        />
        {inputDiv}
      </div>
    );
  }

  return inputDiv;
}

export default ChatInput;