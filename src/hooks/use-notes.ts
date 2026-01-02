"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Note } from '@/types/note';

const NOTES_STORAGE_KEY = 'notehive-notes';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem(NOTES_STORAGE_KEY);
      if (savedNotes) {
        const parsedNotes: Note[] = JSON.parse(savedNotes);
        // Sort by creation date descending
        parsedNotes.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setNotes(parsedNotes);
      }
    } catch (error) {
      console.error("Failed to load notes from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveNotesToLocalStorage = (notesToSave: Note[]) => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesToSave));
    } catch (error) {
      console.error("Failed to save notes to localStorage", error);
    }
  };

  const addNote = useCallback((newNoteData: Omit<Note, 'id' | 'createdAt'>) => {
    const newNote: Note = {
      ...newNoteData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setNotes(prevNotes => {
      const updatedNotes = [newNote, ...prevNotes];
      saveNotesToLocalStorage(updatedNotes);
      return updatedNotes;
    });
    return newNote;
  }, []);

  const updateNote = useCallback((id: string, updatedData: Partial<Omit<Note, 'id' | 'createdAt'>>) => {
    setNotes(prevNotes => {
      const updatedNotes = prevNotes.map(note =>
        note.id === id ? { ...note, ...updatedData } : note
      );
      saveNotesToLocalStorage(updatedNotes);
      return updatedNotes;
    });
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes(prevNotes => {
      const updatedNotes = prevNotes.filter(note => note.id !== id);
      saveNotesToLocalStorage(updatedNotes);
      return updatedNotes;
    });
  }, []);

  return { notes, isLoading, addNote, updateNote, deleteNote };
}
