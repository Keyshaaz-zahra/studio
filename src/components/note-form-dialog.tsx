"use client";

import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Note } from '@/types/note';
import { useToast } from "@/hooks/use-toast";
import { Save } from 'lucide-react';
import * as React from 'react';

const formSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  content: z.string().min(1, 'Content is required.'),
});

type NoteFormValues = z.infer<typeof formSchema>;

interface NoteFormDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (noteData: NoteFormValues, noteId?: string) => void;
  noteToEdit?: Note;
}

const NoteFormDialog: FC<NoteFormDialogProps> = ({ isOpen, onOpenChange, onSave, noteToEdit }) => {
  const { toast } = useToast();
  const form = useForm<NoteFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      content: '',
    },
  });

  const isEditing = !!noteToEdit;
  
  React.useEffect(() => {
    if (isOpen && noteToEdit) {
      form.reset({ title: noteToEdit.title, content: noteToEdit.content });
    } else if (isOpen) {
      form.reset({ title: '', content: '' });
    }
  }, [isOpen, noteToEdit, form]);

  const handleSave = (values: NoteFormValues) => {
    onSave(values, noteToEdit?.id);
    toast({
      title: `Note ${isEditing ? 'updated' : 'saved'}!`,
      description: "Your note has been successfully saved.",
    });
    onOpenChange(false);
  };
  
  const handleOpenChange = (open: boolean) => {
      if(!open) {
          form.reset();
      }
      onOpenChange(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px] md:max-w-lg lg:max-w-2xl bg-card">
        <DialogHeader>
          <DialogTitle className="font-headline">{isEditing ? 'Edit Note' : 'Create New Note'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSave)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Your note title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Write your note here..."
                      className="min-h-[200px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
               <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Save className="mr-2 h-4 w-4" />
                Save
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default NoteFormDialog;
