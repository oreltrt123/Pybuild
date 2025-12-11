// File: components/custom/CodeEditor.jsx
import React from 'react';
import Editor from '@monaco-editor/react';
import { Lock } from 'lucide-react';

const CodeEditor = ({ currentFile, files, onChange, theme, getLanguage, locked, onToggleLock }) => {
  if (!currentFile || !files || !files[currentFile]) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
        No file selected
        {locked && (
        <div className="absolute top-0 left-0 right-0 bg-yellow-200 dark:bg-yellow-800 text-black dark:text-white p-2 z-10 flex justify-between items-center">
          <span className="flex items-center gap-1">
            <Lock className="w-4 h-4" />
            File is locked
          </span>
          <button
            onClick={onToggleLock}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
          >
            Unlock
          </button>
        </div>
      )}
      </div>
    );
  }

  const language = getLanguage ? getLanguage(currentFile) : 'javascript';
  const value = files[currentFile] || '';

  return (
    <Editor
      height="100%"
      language={language}
      theme={theme}
      value={value}
      onChange={(newValue) => onChange && onChange(currentFile, newValue || '')}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        wordWrap: 'on',
        automaticLayout: true,
      }}
      loading="Loading editor..."
    />
  );
};

export default CodeEditor;