import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ChatList } from '@/components/chat/ChatList';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { NewConversationDialog } from '@/components/chat/NewConversationDialog';
import { MessageSquare, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Messages() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [selectedParticipant, setSelectedParticipant] = useState<any>(null);
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSelectConversation = (conversationId: string, participant: any) => {
    setSelectedConversation(conversationId);
    setSelectedParticipant(participant);
  };

  const handleBack = () => {
    setSelectedConversation(null);
    setSelectedParticipant(null);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto">
        <div className="h-[calc(100vh-4rem)] flex bg-card/50 backdrop-blur-sm border-x border-border/50">
          {/* Chat List - Hidden on mobile when conversation selected */}
          <div className={`w-full md:w-80 ${isMobileView && selectedConversation ? 'hidden' : 'block'}`}>
            <ChatList
              onSelectConversation={handleSelectConversation}
              onNewConversation={() => setShowNewDialog(true)}
              selectedId={selectedConversation || undefined}
            />
          </div>

          {/* Chat Window */}
          <div className={`flex-1 ${isMobileView && !selectedConversation ? 'hidden' : 'block'}`}>
            {selectedConversation && selectedParticipant ? (
              <ChatWindow
                conversationId={selectedConversation}
                participant={selectedParticipant}
                onBack={isMobileView ? handleBack : undefined}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                <MessageSquare className="h-16 w-16 mb-4 opacity-50" />
                <p>Sélectionnez une conversation</p>
                <p className="text-sm">ou commencez-en une nouvelle</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <NewConversationDialog
        open={showNewDialog}
        onOpenChange={setShowNewDialog}
        onConversationCreated={handleSelectConversation}
      />
    </div>
  );
}
