// File: convex/workspace.js
import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

export const CreateWorkspace = mutation({
  args: {
    messages: v.any(),
    user: v.id('users'),
  },
  handler: async (ctx, args) => {
    const workspaceId = await ctx.db.insert('workspace', {
      messages: args.messages,
      user: args.user,
    });
    return workspaceId;
  },
});

export const GetWorkspace = query({
  args: {
    workspaceId: v.id('workspace'),
  },
  handler: async (ctx, args) => {
    const result = await ctx.db.get(args.workspaceId);
    return result;
  },
});

export const UpdateMessages = mutation({
  args: {
    workspaceId: v.id('workspace'),
    messages: v.any(),
  },
  handler: async (ctx, args) => {
    const result = await ctx.db.patch(args.workspaceId, {
      messages: args.messages,
    });
    return result;
  },
});

export const UpdateFiles = mutation({
  args: {
    workspaceId: v.id('workspace'),
    files: v.any(),
  },
  handler: async (ctx, args) => {
    const result = await ctx.db.patch(args.workspaceId, {
      fileData: args.files,
    });
    return result;
  },
});

export const GetAllWorkspace = query({
  args: {
    userId: v.id('users'),
  },
  handler: async (ctx, args) => {
    const result = await ctx.db
      .query('workspace')
      .filter((q) => q.eq(q.field('user'), args.userId))
      .collect();

    return result;
  },
});

export const CreateFolder = mutation({
  args: {
    workspaceId: v.id('workspace'),
    path: v.string(),
  },
  handler: async (ctx, args) => {
    const cleanPath = args.path.replace(/^\//, '');
    if (!cleanPath.endsWith('/')) {
      throw new Error('Folder path must end with /');
    }
    const ws = await ctx.db.get(args.workspaceId);
    if (!ws || !ws.fileData) throw new Error('Workspace not found');
    const newFileData = { ...ws.fileData };
    if (newFileData[cleanPath]) {
      throw new Error('Folder already exists');
    }
    newFileData[cleanPath] = { type: 'folder' };
    await ctx.db.patch(args.workspaceId, { fileData: newFileData });
    return true;
  },
});

export const UpdateFile = mutation({
  args: {
    workspaceId: v.id('workspace'),
    path: v.string(),
    content: v.optional(v.string()),
    locked: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const cleanPath = args.path.replace(/^\//, '');
    if (cleanPath.endsWith('/')) {
      throw new Error('Use CreateFolder for folders');
    }
    const ws = await ctx.db.get(args.workspaceId);
    if (!ws || !ws.fileData) throw new Error('Workspace not found');
    const newFileData = { ...ws.fileData };
    let file = newFileData[cleanPath];
    const isNew = !file;
    if (isNew) {
      file = newFileData[cleanPath] = { content: '', locked: false };
    }
    if (args.content !== undefined) {
      file.content = args.content;
    }
    if (args.locked !== undefined) {
      file.locked = args.locked;
    }
    await ctx.db.patch(args.workspaceId, { fileData: newFileData });
    return newFileData[cleanPath];
  },
});

export const DeleteFile = mutation({
  args: { 
    workspaceId: v.id('workspace'), 
    path: v.string(),
    recursive: v.optional(v.boolean())
  },
  handler: async (ctx, args) => {
    const cleanPath = args.path.replace(/^\//, '');
    const ws = await ctx.db.get(args.workspaceId);
    if (!ws || !ws.fileData) throw new Error('Workspace not found');
    const newFileData = { ...ws.fileData };
    const doRecursive = args.recursive || cleanPath.endsWith('/');
    if (doRecursive) {
      const prefix = cleanPath;
      for (const k of Object.keys(newFileData)) {
        if (k.startsWith(prefix)) {
          delete newFileData[k];
        }
      }
    } else {
      delete newFileData[cleanPath];
    }
    await ctx.db.patch(args.workspaceId, { fileData: newFileData });
    return true;
  },
});

export const RenameFile = mutation({
  args: { 
    workspaceId: v.id('workspace'), 
    oldPath: v.string(), 
    newPath: v.string() 
  },
  handler: async (ctx, args) => {
    const oldClean = args.oldPath.replace(/^\//, '');
    const newClean = args.newPath.replace(/^\//, '');
    const ws = await ctx.db.get(args.workspaceId);
    if (!ws || !ws.fileData) throw new Error('Workspace not found');
    if (ws.fileData[newClean]) {
      throw new Error('Target path already exists');
    }
    const newFileData = { ...ws.fileData };
    const isFolder = oldClean.endsWith('/');
    const oldPrefix = oldClean;
    const newPrefix = newClean;
    // Copy to new
    for (const k of Object.keys(newFileData)) {
      if (k.startsWith(oldPrefix)) {
        const rel = k.substring(oldPrefix.length);
        const nk = newPrefix + rel;
        newFileData[nk] = { ...newFileData[k] };
      }
    }
    // Delete old
    for (const k of Object.keys(newFileData)) {
      if (k.startsWith(oldPrefix)) {
        delete newFileData[k];
      }
    }
    await ctx.db.patch(args.workspaceId, { fileData: newFileData });
    return true;
  },
});

export const CopyFile = mutation({
  args: { 
    workspaceId: v.id('workspace'), 
    oldPath: v.string(), 
    newPath: v.string() 
  },
  handler: async (ctx, args) => {
    const oldClean = args.oldPath.replace(/^\//, '');
    const newClean = args.newPath.replace(/^\//, '');
    const ws = await ctx.db.get(args.workspaceId);
    if (!ws || !ws.fileData) throw new Error('Workspace not found');
    if (ws.fileData[newClean]) {
      throw new Error('Target path already exists');
    }
    const newFileData = { ...ws.fileData };
    const isFolder = oldClean.endsWith('/');
    const oldPrefix = oldClean;
    const newPrefix = newClean;
    // Copy to new
    for (const k of Object.keys(newFileData)) {
      if (k.startsWith(oldPrefix)) {
        const rel = k.substring(oldPrefix.length);
        const nk = newPrefix + rel;
        newFileData[nk] = { ...newFileData[k] };
      }
    }
    await ctx.db.patch(args.workspaceId, { fileData: newFileData });
    return true;
  },
});

export const MigrateFileData = mutation({
  args: { workspaceId: v.optional(v.id('workspace')) },
  handler: async (ctx, args) => {
    let workspaces;
    if (args.workspaceId) {
      workspaces = [await ctx.db.get(args.workspaceId)];
    } else {
      workspaces = await ctx.db
        .query('workspace')
        .filter((q) => q.exists(q.field('fileData')))
        .collect();
    }

    let migratedCount = 0;
    for (const ws of workspaces) {
      if (!ws.fileData) continue;
      const newFileData = {};
      let hasChanges = false;
      for (const [path, raw] of Object.entries(ws.fileData)) {
        let content = '';
        let locked = false;
        if (raw?.type === 'folder') {
          newFileData[path] = raw;
        } else if (typeof raw === 'string') {
          content = raw;
          newFileData[path] = { content, locked };
          if (JSON.stringify(newFileData[path]) !== JSON.stringify(raw)) hasChanges = true;
        } else if (raw && typeof raw === 'object') {
          if (raw.code) {
            content = typeof raw.code === 'string' ? raw.code : JSON.stringify(raw.code, null, 2);
            locked = raw.locked ?? false;
          } else if (raw.content !== undefined) {
            content = raw.content;
            locked = raw.locked ?? false;
          } else {
            content = JSON.stringify(raw, null, 2);
          }
          newFileData[path] = { content, locked };
          if (JSON.stringify(newFileData[path]) !== JSON.stringify(raw)) hasChanges = true;
        }
      }
      if (hasChanges) {
        await ctx.db.patch(ws._id, { fileData: newFileData });
        migratedCount++;
      }
    }
    return { success: true, migrated: migratedCount };
  },
});