"use client";

import React, { useEffect, useState } from 'react';
import { 
  FolderTree, 
  Monitor, 
  Settings, 
  Layout, 
  Type, 
  Palette, 
  ChevronRight, 
  ChevronDown,
  RefreshCcw,
  Search,
  Globe
} from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function Home() {
  const { url, setUrl, selectedElement } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex h-screen w-full bg-[#0a0a0a] text-zinc-300 overflow-hidden font-sans">
      {/* Left Sidebar - File Explorer */}
      <aside className="w-64 border-r border-zinc-800 flex flex-col bg-[#0d0d0d]">
        <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-zinc-100">
            <FolderTree size={18} className="text-blue-400" />
            <span>Explorer</span>
          </div>
          <Settings size={16} className="text-zinc-500 hover:text-zinc-100 cursor-pointer transition-colors" />
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {/* Mock File Tree */}
          <div className="space-y-1">
            <FileItem name="src" isFolder isOpen />
            <div className="pl-4 space-y-1">
              <FileItem name="app" isFolder isOpen />
              <div className="pl-4 space-y-1">
                <FileItem name="page.tsx" />
                <FileItem name="layout.tsx" />
                <FileItem name="globals.css" />
              </div>
              <FileItem name="components" isFolder />
            </div>
            <FileItem name="package.json" />
            <FileItem name="tailwind.config.ts" />
          </div>
        </div>
      </aside>

      {/* Main Content - Preview */}
      <main className="flex-1 flex flex-col bg-zinc-900 shadow-2xl relative z-10">
        {/* Toolbar */}
        <div className="h-12 border-b border-zinc-800 flex items-center px-4 bg-[#0d0d0d] justify-between">
          <div className="flex items-center gap-4 flex-1 max-w-2xl">
            <div className="flex items-center gap-2 bg-zinc-800/50 px-3 py-1.5 rounded-full w-full border border-zinc-700/50">
              <Globe size={14} className="text-zinc-500" />
              <input 
                type="text" 
                value={url} 
                onChange={(e) => setUrl(e.target.value)}
                className="bg-transparent border-none outline-none text-sm w-full text-zinc-400"
              />
            </div>
            <button className="p-1.5 hover:bg-zinc-800 rounded-md transition-colors">
              <RefreshCcw size={16} className="text-zinc-400" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-zinc-800 rounded-md p-0.5">
              <button className="px-3 py-1 text-xs bg-zinc-700 rounded shadow-sm text-zinc-100">Desktop</button>
              <button className="px-3 py-1 text-xs text-zinc-400 hover:text-zinc-200">Mobile</button>
            </div>
          </div>
        </div>

        {/* Webview Area */}
        <div className="flex-1 bg-white relative group">
          {/* In a real Electron app, we would use <webview> here */}
          {/* For now, we'll use an iframe as a placeholder since it behaves similarly in dev */}
          <iframe 
            src={url} 
            className="w-full h-full border-none"
            title="Preview"
          />
          
          {/* Inspection Overlay Placeholder */}
          <div className="absolute inset-0 pointer-events-none border-2 border-transparent group-hover:border-blue-500/30 transition-colors" />
        </div>
      </main>

      {/* Right Sidebar - Properties */}
      <aside className="w-80 border-l border-zinc-800 flex flex-col bg-[#0d0d0d]">
        <div className="h-12 border-b border-zinc-800 flex items-center px-4 gap-4">
          <button className="text-sm font-medium text-zinc-100 border-b-2 border-blue-500 h-full px-1">Styles</button>
          <button className="text-sm font-medium text-zinc-400 hover:text-zinc-200 h-full px-1">Computed</button>
          <button className="text-sm font-medium text-zinc-400 hover:text-zinc-200 h-full px-1">Layout</button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {selectedElement ? (
            <div className="p-4 space-y-6">
              <section>
                <div className="flex items-center gap-2 mb-3 text-zinc-400">
                  <Layout size={14} />
                  <span className="text-xs uppercase font-bold tracking-wider">Dimensions</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <PropertyInput label="Width" value="100%" />
                  <PropertyInput label="Height" value="auto" />
                </div>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-3 text-zinc-400">
                  <Palette size={14} />
                  <span className="text-xs uppercase font-bold tracking-wider">Typography</span>
                </div>
                <div className="space-y-2">
                  <PropertyInput label="Font Size" value="16px" />
                  <PropertyInput label="Color" value="#ffffff" />
                  <PropertyInput label="Weight" value="600" />
                </div>
              </section>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-zinc-500 p-8 text-center space-y-4">
              <div className="p-4 bg-zinc-800/30 rounded-full">
                <Search size={32} className="text-zinc-600" />
              </div>
              <p className="text-sm">Select an element in the preview to inspect styles.</p>
              <button className="text-xs text-blue-400 hover:underline">How to use?</button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

function FileItem({ name, isFolder, isOpen }: { name: string; isFolder?: boolean; isOpen?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 py-1 px-2 hover:bg-zinc-800/50 rounded cursor-pointer group transition-colors">
      {isFolder ? (
        isOpen ? <ChevronDown size={14} className="text-zinc-500" /> : <ChevronRight size={14} className="text-zinc-500" />
      ) : (
        <div className="w-3.5" />
      )}
      <span className={`text-sm ${isFolder ? 'text-zinc-300' : 'text-zinc-400'} group-hover:text-zinc-100`}>
        {name}
      </span>
    </div>
  );
}

function PropertyInput({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] text-zinc-500 uppercase font-semibold">{label}</label>
      <input 
        type="text" 
        value={value} 
        readOnly
        className="bg-zinc-800 border-none rounded px-2 py-1.5 text-sm text-zinc-200 outline-none focus:ring-1 focus:ring-blue-500/50"
      />
    </div>
  );
}
