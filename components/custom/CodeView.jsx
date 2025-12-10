'use client';
import React, { useContext, useEffect, useState } from 'react';

import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
  SandpackFileExplorer,
} from '@codesandbox/sandpack-react';
import Lookup from '@/data/Lookup';
import { MessagesContext } from '@/context/MessagesContext';
import Prompt from '@/data/Prompt';
import axios from 'axios';
import { useConvex, useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useParams } from 'next/navigation';
import { Loader2Icon } from 'lucide-react';
import { countToken } from './ChatView';
import { UserDetailContext } from '@/context/UserDetailContext';
import { toast } from 'sonner';
import SandpackPreviewClient from './SandpackPreviewClient';
import { ActionContext } from '@/context/ActionContext';
import { useTheme } from 'next-themes';
import "@/styles/loaders/loader.css"
import { TextShimmer } from '../ui/text-shimmer';
import FeatureShowcase from '@/components/loading/FeatureShowcase';
import FeatureShowcaseDark from '../loading/FeatureShowcaseDark';
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

function CodeView() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('code');
  const [files, setFiles] = useState(Lookup?.DEFAULT_FILE);
  const { messages, setMessages } = useContext(MessagesContext);
  const UpdateFiles = useMutation(api.workspace.UpdateFiles);
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const { action, setAction } = useContext(ActionContext);
  const [currentMessage, setCurrentMessage] = useState("Generating your files...");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const sandpackTheme = mounted 
    ? (resolvedTheme === 'dark' ? 'dark' : 'light')
    : 'light';

  const messagesList = [
    "Generating your files...",
    "Creating the files...",
    "Loading dependencies...",
    "Checking errors...",
    "Almost done..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage(prev => {
        const currentIndex = messagesList.indexOf(prev);
        return messagesList[(currentIndex + 1) % messagesList.length];
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    (action?.actionType == 'deploy' || action?.actionType == 'export') &&
      setActiveTab('preview');
  }, [action]);

  const convex = useConvex();
  const [loading, setLoading] = useState(false);
  const UpdateToken = useMutation(api.users.UpdateToken);

  useEffect(() => {
    id && GetFiles();
  }, [id]);

  const GetFiles = async () => {
    setLoading(true);
    const result = await convex.query(api.workspace.GetWorkspace, {
      workspaceId: id,
    });
    const mergedFils = { ...Lookup.DEFAULT_FILE, ...result?.fileData };
    setFiles(mergedFils);
    setLoading(false);
  };

  useEffect(() => {
    if (messages?.length > 0) {
      console.log(messages);

      const role = messages[messages?.length - 1].role;
      if (role == 'user') {
        GenerateAiCode();
      }
    }
  }, [messages]);

  const GenerateAiCode = async () => {
    if (userDetail?.token < 10) {
      toast("You don't have enough token to generate code");
      return;
    }
    setLoading(true);
    const PROMPT = JSON.stringify(messages) + ' ' + Prompt.CODE_GEN_PROMPT;
    console.log({ PROMPT });
    const result = await axios.post('/api/gen-ai-code', {
      prompt: PROMPT,
    });

    console.log(result?.data);
    const aiResp = result.data;
    const mergedFiles = { ...Lookup.DEFAULT_FILE, ...aiResp?.files };
    setFiles(mergedFiles);
    await UpdateFiles({
      workspaceId: id,
      files: aiResp?.files,
    });
    setLoading(false);
    const token =
      Number(userDetail?.token) - Number(countToken(JSON.stringify(aiResp)));
    setUserDetail((prev) => ({ ...prev, token: token }));
    await UpdateToken({
      token: token,
      userId: userDetail?._id,
    });
  };

  return (
    <div className="relative rounded-md z-50 h-full flex flex-col">

      <div className="bg-white dark:bg-[#151515] w-full p-2 rounded-md rounded-b-none border border-b-0">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="flex items-center flex-wrap shrink-0 bg-[#ecececc9] dark:bg-[#292828] p-1 w-[140px] gap-3 justify-center rounded-full mx-auto">
            <TabsTrigger
              value="code"
              className="text-sm dark:text-[#ecececc9] text-[#151515] rounded-full data-[state=active]:bg-[#c1603c3f] data-[state=active]:bg-opacity-25 p-1 px-2"
            >
              Code
            </TabsTrigger>
            <TabsTrigger
              value="preview"
              className="text-sm dark:text-[#ecececc9] text-[#151515] rounded-full data-[state=active]:bg-[#c1603c3f] data-[state=active]:bg-opacity-25 p-1 px-2"
            >
              Preview
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="flex-1 h-full">
        <SandpackProvider
          files={files}
          template="react"
          theme={sandpackTheme}
          customSetup={{
            dependencies: {
              ...Lookup.DEPENDANCY,
            },
          }}
          className="border-0 rounded-none h-full"
          options={{ externalResources: ['https://cdn.tailwindcss.com'] }}
        >
          <SandpackLayout className="h-full">
            {activeTab == 'code' ? (
              <>
                <SandpackFileExplorer style={{ height: 'calc(100vh - 60px)' }} />
                <SandpackCodeEditor style={{ height: 'calc(100vh - 60px)' }} />
              </>
            ) : (
              <>
                <SandpackPreviewClient />
              </>
            )} 
          </SandpackLayout>
        </SandpackProvider>
      </div>

      {loading && (
        <div className="p-10 bg-white dark:bg-[#151515] rounded-md absolute top-0 w-full h-full flex justify-center items-center border border-[#383838]">
          {mounted ? (resolvedTheme === 'dark' ? <FeatureShowcaseDark /> : <FeatureShowcase />) : <FeatureShowcase />}
        </div>
      )}
    </div>
  );
}

export default CodeView;