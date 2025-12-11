'use client';
import React, { useContext, useEffect, useState, useRef, useCallback } from 'react';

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
import {
  SandpackProvider,
  SandpackLayout,
} from '@codesandbox/sandpack-react';
import "@/styles/loaders/loader.css"
import { TextShimmer } from '../ui/text-shimmer';
import FeatureShowcase from '@/components/loading/FeatureShowcase';
import FeatureShowcaseDark from '../loading/FeatureShowcaseDark';
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import FileExplorer from './FileExplorer';
import CodeEditor from './CodeEditor';

function CodeView() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('code');
  const [files, setFiles] = useState({});
  const { messages, setMessages } = useContext(MessagesContext);
  const UpdateFiles = useMutation(api.workspace.UpdateFiles);
  const CreateFolder = useMutation(api.workspace.CreateFolder);
  const UpdateFile = useMutation(api.workspace.UpdateFile);
  const DeleteFile = useMutation(api.workspace.DeleteFile);
  const RenameFile = useMutation(api.workspace.RenameFile);
  const CopyFile = useMutation(api.workspace.CopyFile);
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const { action, setAction } = useContext(ActionContext);
  const [currentMessage, setCurrentMessage] = useState("Generating your files...");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  // New state for current file in code tab
  const [currentFile, setCurrentFile] = useState(null);
  // State for structured db files
  const [dbFiles, setDbFiles] = useState({});

  const saveTimerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sandpackTheme = mounted 
    ? (resolvedTheme === 'dark' ? 'dark' : 'light')
    : 'light';

  const monacoTheme = mounted 
    ? (resolvedTheme === 'dark' ? 'vs-dark' : 'vs')
    : 'vs';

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

  // Normalize raw file data to structured dbFiles
  const normalizeToDb = useCallback((raw) => {
    const normalized = {};
    for (const [path, value] of Object.entries(raw || {})) {
      const cleanPath = path.replace(/^\//, '').replace(/\/$/, ''); // Extra: strip trailing / for files
      if (value?.type === 'folder') {
        normalized[cleanPath + '/'] = { type: 'folder' }; // Folders end with /
      } else {
        let content = '';
        let locked = false;
        if (typeof value === 'string') {
          content = value;
        } else if (value?.code) {
          content = typeof value.code === 'string' ? value.code : JSON.stringify(value.code, null, 2);
          locked = value.locked ?? false;
        } else if (value?.content !== undefined) {
          content = value.content;
          locked = value.locked ?? false;
        } else {
          content = JSON.stringify(value, null, 2);
        }
        normalized[cleanPath] = { content, locked };
      }
    }
    return normalized;
  }, []);

  // Normalize to plain strings for editor/sandpack
  const normalizeToEditor = useCallback((dbF) => {
    const normalized = {};
    for (const [path, value] of Object.entries(dbF)) {
      if (value?.type !== 'folder') {
        normalized[path.replace(/^\//, '')] = value.content; // Double-clean
      }
    }
    return normalized;
  }, []);

  // Helper to normalize and merge any raw files (used in GetFiles and GenerateAiCode)
  const normalizeAndMergeRaw = useCallback((rawFiles) => {
    // Normalize defaults to clean paths (no leading/trailing /)
    const defaultNormalized = {};
    Object.entries(Lookup.DEFAULT_FILE || {}).forEach(([key, value]) => {
      const cleanKey = key.replace(/^\//, '').replace(/\/$/, '');
      defaultNormalized[cleanKey] = value;
    });
    // Normalize provided raw to clean paths
    const providedNormalized = {};
    Object.entries(rawFiles).forEach(([key, value]) => {
      const cleanKey = key.replace(/^\//, '').replace(/\/$/, '');
      providedNormalized[cleanKey] = value;
    });
    // Merge: defaults first, then override with provided
    const mergedRaw = { ...defaultNormalized, ...providedNormalized };
    console.log('DEBUG: Merged raw keys (cleaned):', Object.keys(mergedRaw));
    return mergedRaw;
  }, []);

  useEffect(() => {
    id && GetFiles();
  }, [id]);

  const GetFiles = async () => {
    setLoading(true);
    try {
      const result = await convex.query(api.workspace.GetWorkspace, {
        workspaceId: id,
      });
      const rawFiles = result?.fileData || {};
      const mergedRaw = normalizeAndMergeRaw(rawFiles);
      const dbF = normalizeToDb(mergedRaw);
      setDbFiles(dbF);
      const editorF = normalizeToEditor(dbF);
      setFiles(editorF);
      console.log('DEBUG: editorF keys after GetFiles:', Object.keys(editorF));
      console.log('DEBUG: Sample content for first key:', Object.keys(editorF)[0] ? editorF[Object.keys(editorF)[0]]?.substring(0, 50) : 'NO KEYS');

      // Set initial current file: sort, pick first valid
      const sortedKeys = Object.keys(editorF).sort();
      if (sortedKeys.length > 0) {
        const newCurrent = sortedKeys[0];
        setCurrentFile(newCurrent);
        console.log('DEBUG: Setting initial currentFile to:', newCurrent);
      }
    } catch (error) {
      console.error('GetFiles failed:', error);
      toast.error('Failed to load files');
      // Fallback to defaults if DB fails
      const fallbackRaw = normalizeAndMergeRaw({});
      const fallbackDb = normalizeToDb(fallbackRaw);
      setDbFiles(fallbackDb);
      const fallbackEditor = normalizeToEditor(fallbackDb);
      setFiles(fallbackEditor);
      if (Object.keys(fallbackEditor).length > 0) {
        setCurrentFile(Object.keys(fallbackEditor).sort()[0]);
      }
    } finally {
      setLoading(false);
    }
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
    try {
      const PROMPT = JSON.stringify(messages) + ' ' + Prompt.CODE_GEN_PROMPT;
      console.log({ PROMPT });
      const result = await axios.post('/api/gen-ai-code', {
        prompt: PROMPT,
      });

      console.log(result?.data);
      const aiResp = result.data;
      const mergedRaw = normalizeAndMergeRaw(aiResp?.files || {});
      const dbF = normalizeToDb(mergedRaw);
      setDbFiles(dbF);
      const editorF = normalizeToEditor(dbF);
      setFiles(editorF);
      console.log('DEBUG: editorF keys after GenerateAiCode:', Object.keys(editorF));

      await UpdateFiles({
        workspaceId: id,
        files: aiResp?.files,
      });
      const token =
        Number(userDetail?.token) - Number(countToken(JSON.stringify(aiResp)));
      setUserDetail((prev) => ({ ...prev, token: token }));
      await UpdateToken({
        token: token,
        userId: userDetail?._id,
      });

      // Reset currentFile to first valid after AI gen
      const sortedKeys = Object.keys(editorF).sort();
      if (sortedKeys.length > 0) {
        setCurrentFile(sortedKeys[0]);
        console.log('DEBUG: Setting currentFile after AI to:', sortedKeys[0]);
      }
    } catch (error) {
      console.error('GenerateAiCode failed:', error);
      toast.error('Failed to generate code');
    } finally {
      setLoading(false);
    }
  };

  // Reset currentFile when switching to code tab
  useEffect(() => {
    if (activeTab === 'code' && !currentFile) {
      const sortedKeys = Object.keys(files).sort();
      if (sortedKeys.length > 0) {
        setCurrentFile(sortedKeys[0]);
      }
    }
  }, [activeTab, files]);

  // Debounced save
  const debouncedSave = useCallback((path, content) => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = setTimeout(async () => {
      try {
        await UpdateFile({
          workspaceId: id,
          path,
          content,
        });
        console.log('DEBUG: Saved to backend:', path);
      } catch (error) {
        console.error('Save failed:', error);
        toast.error('Failed to save file');
      }
    }, 1000);
  }, [id, UpdateFile]);

  // Function to update file content
  const updateFileContent = useCallback((path, content) => {
    setFiles(prev => ({ ...prev, [path]: content }));
    setDbFiles(prev => ({
      ...prev,
      [path]: { ...prev[path], content }
    }));
    debouncedSave(path, content);
  }, [debouncedSave]);

  // Function to get language from file extension
  const getLanguage = useCallback((fileName) => {
    if (fileName.endsWith('.js') || fileName.endsWith('.jsx')) return 'javascript';
    if (fileName.endsWith('.ts') || fileName.endsWith('.tsx')) return 'typescript';
    if (fileName.endsWith('.json')) return 'json';
    if (fileName.endsWith('.css')) return 'css';
    if (fileName.endsWith('.html')) return 'html';
    if (fileName.endsWith('.md')) return 'markdown';
    return 'plaintext';
  }, []);

  const getIsLocked = useCallback((path) => dbFiles?.[path]?.locked || false, [dbFiles]);

  const toggleLock = useCallback(async (path) => {
    try {
      const file = dbFiles[path];
      if (!file || file.type === 'folder') return;
      const newLocked = !file.locked;
      setDbFiles(prev => ({
        ...prev,
        [path]: { ...prev[path], locked: newLocked }
      }));
      await UpdateFile({
        workspaceId: id,
        path,
        locked: newLocked,
      });
    } catch (error) {
      console.error('Toggle lock failed:', error);
      toast.error('Failed to toggle lock');
    }
  }, [dbFiles, id, UpdateFile]);

  const handleNewFile = useCallback(async (path) => {
    try {
      const cleanPath = path.replace(/^\//, '').replace(/\/$/, '');
      if (dbFiles[cleanPath]) {
        toast('File already exists');
        return;
      }
      const content = '// New file\n';
      setDbFiles(prev => ({ ...prev, [cleanPath]: { content, locked: false } }));
      setFiles(prev => ({ ...prev, [cleanPath]: content }));
      await UpdateFile({
        workspaceId: id,
        path: cleanPath,
        content,
      });
      setCurrentFile(cleanPath);
      console.log('DEBUG: Created and selected new file:', cleanPath);
    } catch (error) {
      console.error('New file failed:', error);
      toast.error(`Failed to create file: ${error.message}`);
    }
  }, [dbFiles, id, UpdateFile]);

  const handleNewFolder = useCallback(async (path) => {
    try {
      const cleanPath = path.replace(/^\//, '');
      if (cleanPath.endsWith('/') && dbFiles[cleanPath]) {
        toast('Folder already exists');
        return;
      }
      setDbFiles(prev => ({ ...prev, [cleanPath]: { type: 'folder' } }));
      await CreateFolder({
        workspaceId: id,
        path: cleanPath,
      });
    } catch (error) {
      console.error('New folder failed:', error);
      toast.error(`Failed to create folder: ${error.message}`);
    }
  }, [dbFiles, id, CreateFolder]);

  const handleUpload = useCallback(async (path, content) => {
    try {
      const cleanPath = path.replace(/^\//, '').replace(/\/$/, '');
      if (dbFiles[cleanPath]) {
        toast('Path already exists');
        return;
      }
      setDbFiles(prev => ({ ...prev, [cleanPath]: { content, locked: false } }));
      setFiles(prev => ({ ...prev, [cleanPath]: content }));
      await UpdateFile({
        workspaceId: id,
        path: cleanPath,
        content,
      });
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error(`Failed to upload: ${error.message}`);
    }
  }, [dbFiles, id, UpdateFile]);

  const handleDelete = useCallback(async (path, recursive) => {
    try {
      const cleanPath = path.replace(/^\//, '');
      const isFolder = cleanPath.endsWith('/');
      if (isFolder && !recursive) {
        toast('Use recursive for folders');
        return;
      }
      setDbFiles(prev => {
        const newPrev = { ...prev };
        const prefix = cleanPath;
        for (const k of Object.keys(newPrev)) {
          if (k.startsWith(prefix)) {
            delete newPrev[k];
          }
        }
        return newPrev;
      });
      setFiles(prev => {
        const newPrev = { ...prev };
        const prefix = cleanPath;
        for (const k of Object.keys(newPrev)) {
          if (k.startsWith(prefix)) {
            delete newPrev[k];
          }
        }
        return newPrev;
      });
      if (currentFile?.startsWith(cleanPath)) {
        setCurrentFile(null);
      }
      await DeleteFile({
        workspaceId: id,
        path: cleanPath,
        recursive,
      });
      console.log('DEBUG: Deleted:', cleanPath);
    } catch (error) {
      console.error('Delete failed:', error);
      toast.error(`Failed to delete: ${error.message}`);
    }
  }, [currentFile, dbFiles, id, DeleteFile]);

  const handleRename = useCallback(async (oldPath, newPath) => {
    try {
      const oldClean = oldPath.replace(/^\//, '');
      const newClean = newPath.replace(/^\//, '');
      if (dbFiles[newClean]) {
        toast('Target path already exists');
        return;
      }
      const isFolder = oldClean.endsWith('/');
      setDbFiles(prev => {
        const newPrev = { ...prev };
        const oldPrefix = oldClean;
        const newPrefix = newClean;
        const toDelete = [];
        for (const k of Object.keys(newPrev)) {
          if (k.startsWith(oldPrefix)) {
            const rel = k.substring(oldPrefix.length);
            const nk = newPrefix + rel;
            newPrev[nk] = newPrev[k];
            toDelete.push(k);
          }
        }
        toDelete.forEach(k => delete newPrev[k]);
        return newPrev;
      });
      setFiles(prev => {
        const newPrev = { ...prev };
        const oldPrefix = oldClean;
        const newPrefix = newClean;
        const toDelete = [];
        for (const k of Object.keys(newPrev)) {
          if (k.startsWith(oldPrefix)) {
            const rel = k.substring(oldPrefix.length);
            const nk = newPrefix + rel;
            newPrev[nk] = newPrev[k];
            toDelete.push(k);
          }
        }
        toDelete.forEach(k => delete newPrev[k]);
        return newPrev;
      });
      if (currentFile === oldPath || currentFile?.startsWith(oldPath)) {
        const rel = currentFile ? currentFile.substring(oldClean.length) : '';
        setCurrentFile(newClean + rel);
      }
      await RenameFile({
        workspaceId: id,
        oldPath: oldClean,
        newPath: newClean,
      });
      console.log('DEBUG: Renamed', oldClean, 'to', newClean);
    } catch (error) {
      console.error('Rename failed:', error);
      toast.error(`Failed to rename: ${error.message}`);
    }
  }, [currentFile, dbFiles, id, RenameFile]);

  const handleDuplicate = useCallback(async (oldPath, newPath) => {
    try {
      const oldClean = oldPath.replace(/^\//, '');
      const newClean = newPath.replace(/^\//, '');
      if (dbFiles[newClean]) {
        toast('Target path already exists');
        return;
      }
      setDbFiles(prev => {
        const newPrev = { ...prev };
        const oldPrefix = oldClean;
        const newPrefix = newClean;
        for (const k of Object.keys(newPrev)) {
          if (k.startsWith(oldPrefix)) {
            const rel = k.substring(oldPrefix.length);
            const nk = newPrefix + rel;
            newPrev[nk] = { ...newPrev[k] };
          }
        }
        return newPrev;
      });
      setFiles(prev => {
        const newPrev = { ...prev };
        const oldPrefix = oldClean;
        const newPrefix = newClean;
        for (const k of Object.keys(newPrev)) {
          if (k.startsWith(oldPrefix)) {
            const rel = k.substring(oldPrefix.length);
            const nk = newPrefix + rel;
            newPrev[nk] = newPrev[k];
          }
        }
        return newPrev;
      });
      await CopyFile({
        workspaceId: id,
        oldPath: oldClean,
        newPath: newClean,
      });
      console.log('DEBUG: Duplicated', oldClean, 'to', newClean);
    } catch (error) {
      console.error('Duplicate failed:', error);
      toast.error(`Failed to duplicate: ${error.message}`);
    }
  }, [dbFiles, id, CopyFile]);

  const handleToggleLock = useCallback((path) => {
    toggleLock(path);
  }, [toggleLock]);

  // Main render
  console.log('DEBUG FULL STATE BEFORE RENDER:', { activeTab, currentFile, filesKeys: Object.keys(files) });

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
        {activeTab === 'code' ? (
          <div className="flex h-full border rounded-b-md" style={{ height: 'calc(100vh - 60px)' }}>
            <FileExplorer
              dbFiles={dbFiles}
              onFileSelect={(path) => {
                const cleanPath = path.replace(/^\//, '');
                setCurrentFile(cleanPath);
                console.log('DEBUG: File selected (clean):', cleanPath, 'Content exists?', !!files[cleanPath]);
              }}
              currentFile={currentFile}
              onNewFile={handleNewFile}
              onNewFolder={handleNewFolder}
              onUpload={handleUpload}
              onDelete={handleDelete}
              onRename={handleRename}
              onDuplicate={handleDuplicate}
              onToggleLock={handleToggleLock}
              getIsLocked={getIsLocked}
            />
            <CodeEditor
              currentFile={currentFile}
              files={files}
              onChange={updateFileContent}
              theme={monacoTheme}
              getLanguage={getLanguage}
              locked={getIsLocked(currentFile)}
              onToggleLock={() => handleToggleLock(currentFile)}
            />
          </div>
        ) : (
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
              <SandpackPreviewClient />
            </SandpackLayout>
          </SandpackProvider>
        )}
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