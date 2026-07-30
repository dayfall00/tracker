import React, { useState, useEffect, useCallback } from 'react';
import { Note } from '../../types';
import { FileText, Pin, Clock, Save, Plus, Search, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface NotesManagerProps {
  initialNotes?: Note[];
}

const DUMMY_NOTES: Note[] = [
  { id: '1', title: 'React Interivew Prep', content: '## Core Concepts\n- Virtual DOM\n- Hooks (useState, useEffect)\n- Context API\n- Reconciliation', isPinned: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', title: 'System Design Basics', content: '1. Load Balancing\n2. Caching (Redis/Memcached)\n3. Database Sharding', isPinned: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
];

export const NotesManager: React.FC<NotesManagerProps> = ({ initialNotes = DUMMY_NOTES }) => {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(notes[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');

  const activeNote = notes.find(n => n.id === activeNoteId);

  const createNote = () => {
    const newNote: Note = {
      id: Math.random().toString(36).substring(7),
      title: 'Untitled Note',
      content: '',
      isPinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setIsEditing(true);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setSaveStatus('saving');
    setNotes(notes.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString(), lastSavedAt: new Date().toISOString() } : n));
    setTimeout(() => setSaveStatus('saved'), 1000);
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
    if (activeNoteId === id) setActiveNoteId(null);
  };

  const togglePin = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    updateNote(id, { isPinned: !notes.find(n => n.id === id)?.isPinned });
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });

  return (
    <div className="flex h-full bg-white dark:bg-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
      
      {/* Sidebar */}
      <div className="w-80 flex flex-col border-r border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-500" />
              Notes
            </h2>
            <button 
              onClick={createNote}
              className="p-2 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20 rounded-lg transition-colors focus:outline-none"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none shadow-sm"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
          {filteredNotes.map(note => (
            <div
              key={note.id}
              onClick={() => { setActiveNoteId(note.id); setIsEditing(false); }}
              className={`group flex flex-col p-3 rounded-xl cursor-pointer transition-all border ${activeNoteId === note.id ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800/50' : 'bg-transparent hover:bg-white dark:hover:bg-gray-800 border-transparent hover:border-gray-200 dark:hover:border-gray-700'}`}
            >
              <div className="flex items-start justify-between mb-1">
                <h3 className={`font-medium text-sm truncate pr-2 ${activeNoteId === note.id ? 'text-indigo-900 dark:text-indigo-200' : 'text-gray-800 dark:text-gray-200'}`}>
                  {note.title || 'Untitled'}
                </h3>
                <button 
                  onClick={(e) => togglePin(note.id, e)}
                  className={`focus:outline-none shrink-0 ${note.isPinned ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100'}`}
                >
                  <Pin className={`w-3.5 h-3.5 ${note.isPinned ? 'fill-current' : ''}`} />
                </button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-2">
                {note.content || 'No content'}
              </p>
              <div className="flex items-center justify-between text-[10px] text-gray-400 dark:text-gray-500 mt-auto">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {new Date(note.updatedAt).toLocaleDateString()}
                </div>
                {activeNoteId === note.id && (
                  <button onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }} className="text-red-400 hover:text-red-600 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Editor/Viewer */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-950 min-w-0">
        {activeNote ? (
          <>
            <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100 dark:border-gray-900">
              <input
                type="text"
                value={activeNote.title}
                onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                placeholder="Note Title"
                className="text-2xl font-bold bg-transparent border-none outline-none text-gray-900 dark:text-white w-full placeholder-gray-300 dark:placeholder-gray-700"
              />
              <div className="flex items-center gap-4 shrink-0">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  {saveStatus === 'saving' ? (
                    <><Save className="w-3.5 h-3.5 animate-pulse" /> Saving...</>
                  ) : (
                    <><CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> Saved</>
                  )}
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="px-4 py-1.5 text-sm font-medium rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors focus:outline-none"
                >
                  {isEditing ? 'Preview' : 'Edit'}
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              {isEditing ? (
                <textarea
                  value={activeNote.content}
                  onChange={(e) => updateNote(activeNote.id, { content: e.target.value })}
                  placeholder="Write your markdown here..."
                  className="w-full h-full min-h-[400px] resize-none bg-transparent border-none outline-none text-gray-700 dark:text-gray-300 font-mono text-sm leading-relaxed placeholder-gray-300 dark:placeholder-gray-700"
                />
              ) : (
                <div className="prose prose-indigo dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-indigo-500">
                  <ReactMarkdown>{activeNote.content || '*Empty note*'}</ReactMarkdown>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 dark:text-gray-600">
            <FileText className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">No note selected</p>
            <p className="text-sm">Select a note from the sidebar or create a new one.</p>
            <button 
              onClick={createNote}
              className="mt-6 flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Create Note
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// CheckCircle2 icon needed in this file for save status
import { CheckCircle2 } from 'lucide-react';
