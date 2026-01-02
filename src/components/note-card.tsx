import type { FC } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileEdit, Trash2 } from 'lucide-react';
import type { Note } from '@/types/note';
import { format } from 'date-fns';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (noteId: string) => void;
}

const NoteCard: FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
  const formattedDate = format(new Date(note.createdAt), "PPP");

  return (
    <Card className="flex flex-col h-full break-inside-avoid-column shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-xl break-words">{note.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground line-clamp-4 break-words">{note.content}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center text-sm text-muted-foreground mt-auto border-t pt-4">
        <time dateTime={note.createdAt}>{formattedDate}</time>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" aria-label="Edit note" onClick={() => onEdit(note)}>
            <FileEdit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Delete note" onClick={() => onDelete(note.id)} className="text-destructive hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default NoteCard;
