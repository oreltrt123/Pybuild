// File: components/custom/FileExplorer.jsx
import { File, Folder, Lock } from 'lucide-react';
import React, { useMemo, useState, useEffect, useRef } from 'react';

const buildTree = (dbFiles) => {
  const root = { children: {}, type: 'root', path: '' };
  // First, process folder markers to create empty folders
  Object.entries(dbFiles).forEach(([path, value]) => {
    const cleanPath = path.replace(/^\//, '');
    if (value?.type === 'folder') {
      const folderPath = cleanPath.replace(/\/$/, '');
      const parts = folderPath.split('/');
      let current = root;
      let currentPath = '';
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (!part) continue;
        currentPath += (currentPath ? '/' : '') + part;
        if (!current.children[part]) {
          current.children[part] = {
            name: part,
            children: {},
            type: 'folder',
            path: currentPath,
          };
        }
        current = current.children[part];
      }
    }
  });
  // Then, add files
  Object.entries(dbFiles).forEach(([path, value]) => {
    if (value?.type === 'folder') return;
    const cleanPath = path.replace(/^\//, '');
    const parts = cleanPath.split('/');
    let current = root;
    let currentPath = '';
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      currentPath += (currentPath ? '/' : '') + part;
      if (!current.children[part]) {
        current.children[part] = {
          name: part,
          children: {},
          type: 'folder',
          path: currentPath,
        };
      }
      current = current.children[part];
    }
    const fileName = parts[parts.length - 1];
    if (fileName) {
      const fullPath = currentPath + (currentPath ? '/' : '') + fileName;
      current.children[fileName] = {
        name: fileName,
        type: 'file',
        path: fullPath,
        locked: value?.locked || false,
      };
    }
  });
  return root;
};

const FileTreeNode = ({ node, onFileSelect, expandedFolders, toggleExpanded, currentFile, onContextMenu, getIsLocked }) => {
  const isFolder = node.type === 'folder';
  const isExpanded = expandedFolders.has(node.path);
  const isActive = node.type === 'file' && currentFile === node.path;
  const isLocked = node.type === 'file' && getIsLocked(node.path);

  const handleClick = (e) => {
    e.stopPropagation();
    if (isFolder) {
      toggleExpanded(node.path);
    } else {
      onFileSelect(node.path);
    }
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onContextMenu(e, node);
  };

  const sortedChildren = Object.entries(node.children || {}).sort(([aKey, aNode], [bKey, bNode]) => {
    const aType = aNode.type === 'folder' ? 0 : 1;
    const bType = bNode.type === 'folder' ? 0 : 1;
    if (aType !== bType) return aType - bType;
    return aKey.localeCompare(bKey);
  });

  return (
    <li className="">
      <button
        onClick={handleClick}
        onContextMenu={handleContextMenu}
        className={`w-full text-left px-2 py-0.5 text-[13px] rounded flex items-center gap-2 ${
          isActive
            ? 'text-black'
            : 'text-black/70 hover:text-black'
        } ${isLocked ? 'opacity-60' : ''}`}
      >
        <span className="flex items-center gap-1">
          {isFolder ? <Folder className='w-4 h-4'/> : <File className='w-4 h-4'/>}
          {isLocked && <Lock className='w-3 h-3 text-red-500' />}
        </span>
        <span className='ml-[-3px]'>{node.name}</span>
      </button>
      {isFolder && isExpanded && sortedChildren.length > 0 && (
        <ul className="ml-4 space-y-0.5">
          {sortedChildren.map(([key, child]) => (
            <FileTreeNode
              key={key}
              node={child}
              onFileSelect={onFileSelect}
              expandedFolders={expandedFolders}
              toggleExpanded={toggleExpanded}
              currentFile={currentFile}
              onContextMenu={onContextMenu}
              getIsLocked={getIsLocked}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

const FileExplorer = ({ dbFiles, onFileSelect, currentFile, onNewFile, onNewFolder, onUpload, onDelete, onRename, onDuplicate, onToggleLock, getIsLocked }) => {
  const tree = useMemo(() => buildTree(dbFiles), [dbFiles]);
  const [expandedFolders, setExpandedFolders] = useState(new Set());
  const [contextMenu, setContextMenu] = useState(null);
  const fileInputRef = useRef(null);
  const [pendingUploadPath, setPendingUploadPath] = useState('');

  const toggleExpanded = (path) => {
    setExpandedFolders((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(path)) {
        newSet.delete(path);
      } else {
        newSet.add(path);
      }
      return newSet;
    });
  };

  const handleContextMenu = (e, node) => {
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      path: node.path,
      isFolder: node.type === 'folder',
      node,
    });
  };

  const handleCloseMenu = () => {
    setContextMenu(null);
    setPendingUploadPath('');
  };

  useEffect(() => {
    const handleClickOutside = () => handleCloseMenu();
    if (contextMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [contextMenu]);

  const handleNewFile = () => {
    const name = window.prompt('New file name (e.g., App.js):');
    if (name && name.trim()) {
      const fullPath = contextMenu.path + (contextMenu.path ? '/' : '') + name.trim();
      onNewFile(fullPath);
    }
    handleCloseMenu();
  };

  const handleNewFolder = () => {
    const name = window.prompt('New folder name:');
    if (name && name.trim()) {
      const fullPath = contextMenu.path + (contextMenu.path ? '/' : '') + name.trim() + '/';
      onNewFolder(fullPath);
    }
    handleCloseMenu();
  };

  const handleUploadClick = () => {
    const relPath = window.prompt('Upload path relative to current folder (e.g., images/logo.png):') || '';
    if (relPath.trim()) {
      setPendingUploadPath(contextMenu.path + (contextMenu.path ? '/' : '') + relPath.trim());
      fileInputRef.current?.click();
    }
    handleCloseMenu();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && pendingUploadPath) {
      const reader = new FileReader();
      reader.onload = (ee) => {
        const content = ee.target.result;
        onUpload(pendingUploadPath, content);
      };
      if (file.type?.startsWith('text/') || !file.type) {
        reader.readAsText(file, 'utf-8');
      } else {
        reader.readAsDataURL(file);
      }
    }
    e.target.value = '';
    handleCloseMenu();
  };

  const handleRename = () => {
    const oldPath = contextMenu.path;
    let newName;
    let newPath;
    if (contextMenu.isFolder) {
      newName = window.prompt('New folder name:', contextMenu.node.name);
      if (newName && newName.trim() && newName !== contextMenu.node.name) {
        const segments = oldPath.replace(/\/$/, '').split('/').slice(0, -1);
        const parentPath = segments.length ? '/' + segments.join('/') : '';
        newPath = parentPath + (parentPath ? '/' : '') + newName.trim() + '/';
      }
    } else {
      newName = window.prompt('New file name:', contextMenu.node.name);
      if (newName && newName.trim() && newName !== contextMenu.node.name) {
        const dir = oldPath.substring(0, oldPath.lastIndexOf('/'));
        newPath = dir + (dir ? '/' : '') + newName.trim();
      }
    }
    if (newPath) {
      onRename(oldPath, newPath);
    }
    handleCloseMenu();
  };

  const handleDuplicate = () => {
    const oldPath = contextMenu.path;
    let newName;
    let newPath;
    if (contextMenu.isFolder) {
      newName = window.prompt('Duplicate folder as:', contextMenu.node.name);
      if (newName && newName.trim()) {
        const segments = oldPath.replace(/\/$/, '').split('/').slice(0, -1);
        const parentPath = segments.length ? '/' + segments.join('/') : '';
        newPath = parentPath + (parentPath ? '/' : '') + newName.trim() + '/';
      }
    } else {
      newName = window.prompt('Duplicate file as:', contextMenu.node.name);
      if (newName && newName.trim()) {
        const dir = oldPath.substring(0, oldPath.lastIndexOf('/'));
        newPath = dir + (dir ? '/' : '') + newName.trim();
      }
    }
    if (newPath) {
      onDuplicate(oldPath, newPath);
    }
    handleCloseMenu();
  };

  const handleToggleLock = () => {
    onToggleLock(contextMenu.path);
    handleCloseMenu();
  };

  const handleDelete = () => {
    const isRecursive = contextMenu.isFolder;
    if (isRecursive && !window.confirm('Delete this folder and all contents?')) return;
    if (!isRecursive && !window.confirm('Delete this file?')) return;
    onDelete(contextMenu.path, isRecursive);
    handleCloseMenu();
  };

  // Auto-expand path to current file if needed
  useEffect(() => {
    if (currentFile) {
      const parts = currentFile.split('/').slice(0, -1);
      let path = '';
      for (const part of parts) {
        path += (path ? '/' : '') + part;
        if (!expandedFolders.has(path)) {
          setExpandedFolders((prev) => new Set([...prev, path]));
        }
      }
    }
  }, [currentFile, expandedFolders]);

  const sortedTopLevel = Object.entries(tree.children).sort(([aKey, aNode], [bKey, bNode]) => {
    const aType = aNode.type === 'folder' ? 0 : 1;
    const bType = bNode.type === 'folder' ? 0 : 1;
    if (aType !== bType) return aType - bType;
    return aKey.localeCompare(bKey);
  });

  return (
    <div
      className="w-64 border-r border-gray-200 dark:border-gray-700 overflow-y-auto relative"
      style={{ height: 'calc(100vh - 60px)' }}
      onContextMenu={(e) => {
        e.preventDefault();
        setContextMenu({
          x: e.clientX,
          y: e.clientY,
          path: '',
          isFolder: true,
          node: { path: '', name: 'Root', type: 'folder' },
        });
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        style={{ display: 'none' }}
        onChange={handleFileUpload}
      />
      {sortedTopLevel.length > 0 ? (
        <ul className="p-2 space-y-1">
          {sortedTopLevel.map(([key, child]) => (
            <FileTreeNode
              key={key}
              node={child}
              onFileSelect={onFileSelect}
              expandedFolders={expandedFolders}
              toggleExpanded={toggleExpanded}
              currentFile={currentFile}
              onContextMenu={handleContextMenu}
              getIsLocked={getIsLocked}
            />
          ))}
        </ul>
      ) : (
        <div className="p-2 text-sm text-gray-500 dark:text-gray-400">No files</div>
      )}
      {contextMenu && (
        <div
          className="fixed z-50 bg-white dark:bg-[#151515] border border-gray-200 dark:border-gray-700 rounded-md shadow-lg py-1 min-w-[150px]"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button
            className="w-full text-left px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={handleNewFile}
          >
            New File
          </button>
          <button
            className="w-full text-left px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={handleNewFolder}
          >
            New Folder
          </button>
          <button
            className="w-full text-left px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={handleUploadClick}
          >
            Upload File
          </button>
          {contextMenu.node && contextMenu.node.type === 'file' && (
            <>
              <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
              <button
                className="w-full text-left px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={handleRename}
              >
                Rename
              </button>
              <button
                className="w-full text-left px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={handleDuplicate}
              >
                Duplicate
              </button>
              <button
                className="w-full text-left px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={handleToggleLock}
              >
                {getIsLocked(contextMenu.path) ? 'Unlock' : 'Lock'} File
              </button>
              <button
                className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={handleDelete}
              >
                Delete
              </button>
            </>
          )}
          {contextMenu.isFolder && contextMenu.path !== '' && (
            <>
              <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
              <button
                className="w-full text-left px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={handleRename}
              >
                Rename Folder
              </button>
              <button
                className="w-full text-left px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={handleDuplicate}
              >
                Duplicate Folder
              </button>
              <button
                className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={handleDelete}
              >
                Delete Folder
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default FileExplorer;