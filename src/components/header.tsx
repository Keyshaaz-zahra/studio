import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

type HeaderProps = {
  onNewNote: () => void;
};

const Header: FC<HeaderProps> = ({ onNewNote }) => {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-10 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-2xl font-bold font-headline text-foreground">NoteHive</h1>
          <Button onClick={onNewNote} className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Plus className="mr-2 h-4 w-4" /> New Note
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
