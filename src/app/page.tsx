"use client";

import { useState } from 'react';
import type { Note } from '@/types/note';
import { useNotes } from '@/hooks/use-notes';
import Header from '@/components/header';
import NoteList from '@/components/note-list';
import NoteFormDialog from '@/components/note-form-dialog';
import DeleteConfirmationDialog from '@/components/delete-confirmation-dialog';
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { notes, isLoading, addNote, updateNote, deleteNote } = useNotes();
  const { toast } = useToast();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState<Note | undefined>(undefined);

  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [noteToDeleteId, setNoteToDeleteId] = useState<string | undefined>(undefined);

  const handleNewNote = () => {
    setNoteToEdit(undefined);
    setIsFormOpen(true);
  };

  const handleEditNote = (note: Note) => {
    setNoteToEdit(note);
    setIsFormOpen(true);
  };
  
  const handleOpenDeleteDialog = (noteId: string) => {
    setNoteToDeleteId(noteId);
    setIsDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (noteToDeleteId) {
      deleteNote(noteToDeleteId);
      toast({
        title: "Note Deleted",
        description: "Your note has been successfully deleted.",
      });
      setNoteToDeleteId(undefined);
    }
    setIsDeleteConfirmOpen(false);
  };

  const handleSaveNote = (noteData: { title: string, content: string }, noteId?: string) => {
    if (noteId) {
      updateNote(noteId, noteData);
    } else {
      addNote(noteData);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNewNote={handleNewNote} />
      <main className="flex-grow">
        <NoteList
          notes={notes}
          isLoading={isLoading}
          onEditNote={handleEditNote}
          onDeleteNote={handleOpenDeleteDialog}
        />
      </main>
      
      <NoteFormDialog
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSave={handleSaveNote}
        noteToEdit={noteToEdit}
      />

      <DeleteConfirmationDialog
        isOpen={isDeleteConfirmOpen}
        onOpenChange={setIsDeleteConfirmOpen}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
