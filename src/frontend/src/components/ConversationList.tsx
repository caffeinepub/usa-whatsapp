import { useState } from 'react';
import { useContacts } from '../hooks/useContacts';
import { Button } from '@/components/ui/button';
import { Plus, MessageCircle } from 'lucide-react';
import { AddContactDialog } from './AddContactDialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ConversationListProps {
  onSelectContact: (principal: string) => void;
}

export function ConversationList({ onSelectContact }: ConversationListProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { contacts } = useContacts();

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Conversations</h2>
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            size="sm"
            className="rounded-full"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Chat
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        {contacts.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <div className="mb-4 rounded-full bg-muted p-6">
              <MessageCircle className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              No conversations yet
            </h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Add a contact to start messaging
            </p>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Contact
            </Button>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {contacts.map((contact) => (
              <button
                key={contact.principal}
                onClick={() => onSelectContact(contact.principal)}
                className="flex w-full items-center gap-3 p-4 transition-colors hover:bg-accent"
              >
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-sage text-white text-lg font-semibold">
                    {contact.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-foreground">{contact.name}</h3>
                  <p className="text-sm text-muted-foreground font-mono truncate">
                    {contact.principal}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </ScrollArea>

      <AddContactDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
      />
    </div>
  );
}
