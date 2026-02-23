import { useMessages } from '../hooks/useMessages';
import { useContacts } from '../hooks/useContacts';
import { MessageInput } from './MessageInput';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useEffect, useRef } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

interface ChatViewProps {
  contactPrincipal: string;
  onBack: () => void;
}

export function ChatView({ contactPrincipal, onBack }: ChatViewProps) {
  const { identity } = useInternetIdentity();
  const { messages, isLoading } = useMessages(contactPrincipal);
  const { getContactName } = useContacts();
  const scrollRef = useRef<HTMLDivElement>(null);

  const contactName = getContactName(contactPrincipal);
  const myPrincipal = identity?.getPrincipal().toString() || '';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-sage text-white font-semibold">
              {contactName.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="font-semibold text-foreground">{contactName}</h2>
            <p className="text-xs text-muted-foreground font-mono truncate">
              {contactPrincipal}
            </p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">
              No messages yet. Start the conversation!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message, index) => {
              const isMyMessage = message.sender === myPrincipal;
              return (
                <div
                  key={index}
                  className={`flex ${isMyMessage ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                      isMyMessage
                        ? 'bg-terracotta text-white rounded-br-sm'
                        : 'bg-muted text-foreground rounded-bl-sm'
                    }`}
                  >
                    <p className="break-words">{message.content}</p>
                    <p
                      className={`mt-1 text-xs ${
                        isMyMessage ? 'text-white/70' : 'text-muted-foreground'
                      }`}
                    >
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </ScrollArea>

      <MessageInput contactPrincipal={contactPrincipal} />
    </div>
  );
}
