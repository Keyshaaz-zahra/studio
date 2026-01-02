"use client";

import type { FC } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Note } from '@/types/note';
import NoteCard from './note-card';

interface NoteListProps {
  notes: Note[];
  isLoading: boolean;
  onEditNote: (note: Note) => void;
  onDeleteNote: (noteId: string) => void;
}

const NoteList: FC<NoteListProps> = ({ notes, isLoading, onEditNote, onDeleteNote }) => {
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
             <div key={i} className="mb-6 break-inside-avoid-column">
                <Skeleton className="h-48 w-full" />
             </div>
          ))}
        </div>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-headline text-foreground">No notes yet!</h2>
        <p className="text-muted-foreground mt-2">Click "New Note" to get started.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6">
        {notes.map(note => (
            <div key={note.id} className="mb-6 break-inside-avoid-column">
                <NoteCard
                    note={note}
                    onEdit={onEditNote}
                    onDelete={onDeleteNote}
                />
            </div>
        ))}
      </div>
    </div>
  );
};

export default NoteList;
