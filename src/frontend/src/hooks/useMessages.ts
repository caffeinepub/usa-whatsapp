import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import { Principal } from '@dfinity/principal';

interface Message {
  content: string;
  sender: string;
  timestamp: string;
}

export function useMessages(contactPrincipal: string) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();

  const myPrincipal = identity?.getPrincipal().toString() || '';

  const { data: rawMessages = [], isLoading } = useQuery<string[]>({
    queryKey: ['messages', contactPrincipal, myPrincipal],
    queryFn: async () => {
      if (!actor || !myPrincipal) return [];
      
      try {
        const participants = [
          Principal.fromText(myPrincipal),
          Principal.fromText(contactPrincipal),
        ];
        const messages = await actor.getConversation(participants);
        return messages;
      } catch (error) {
        // Conversation doesn't exist yet
        return [];
      }
    },
    enabled: !!actor && !isFetching && !!myPrincipal && !!contactPrincipal,
    refetchInterval: 3000, // Poll every 3 seconds for new messages
  });

  // Parse messages with metadata
  const messages: Message[] = rawMessages.map((msg) => {
    // Format: "SENDER_PRINCIPAL|TIMESTAMP|MESSAGE_CONTENT"
    const parts = msg.split('|');
    if (parts.length >= 3) {
      return {
        sender: parts[0],
        timestamp: parts[1],
        content: parts.slice(2).join('|'),
      };
    }
    // Fallback for messages without metadata
    return {
      sender: myPrincipal,
      timestamp: new Date().toLocaleTimeString(),
      content: msg,
    };
  });

  return { messages, isLoading };
}

export function useSendMessage() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  const myPrincipal = identity?.getPrincipal().toString() || '';

  const mutation = useMutation({
    mutationFn: async ({
      contactPrincipal,
      message,
    }: {
      contactPrincipal: string;
      message: string;
    }) => {
      if (!actor || !myPrincipal) {
        throw new Error('Not authenticated');
      }

      const participants = [
        Principal.fromText(myPrincipal),
        Principal.fromText(contactPrincipal),
      ];

      // Format message with metadata: "SENDER|TIMESTAMP|CONTENT"
      const timestamp = new Date().toLocaleTimeString();
      const formattedMessage = `${myPrincipal}|${timestamp}|${message}`;

      await actor.sendMessage(participants, formattedMessage);
    },
    onSuccess: (_, variables) => {
      // Invalidate messages query to refetch
      queryClient.invalidateQueries({
        queryKey: ['messages', variables.contactPrincipal, myPrincipal],
      });
    },
  });

  return {
    sendMessage: (contactPrincipal: string, message: string) =>
      mutation.mutateAsync({ contactPrincipal, message }),
    isPending: mutation.isPending,
  };
}
