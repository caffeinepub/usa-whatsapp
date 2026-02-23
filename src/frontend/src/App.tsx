import { useInternetIdentity } from './hooks/useInternetIdentity';
import { LoginScreen } from './components/LoginScreen';
import { Layout } from './components/Layout';
import { ConversationList } from './components/ConversationList';
import { ChatView } from './components/ChatView';
import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const { identity, loginStatus } = useInternetIdentity();
  const [selectedContact, setSelectedContact] = useState<string | null>(null);

  if (loginStatus === 'initializing') {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    return <LoginScreen />;
  }

  return (
    <>
      <Layout>
        {selectedContact ? (
          <ChatView
            contactPrincipal={selectedContact}
            onBack={() => setSelectedContact(null)}
          />
        ) : (
          <ConversationList onSelectContact={setSelectedContact} />
        )}
      </Layout>
      <Toaster />
    </>
  );
}

export default App;
