import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, MessageSquarePlus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Conversation {
  id: string;
  updated_at: string;
  participant?: {
    id: string;
    full_name: string;
    avatar_url: string | null;
  };
  lastMessage?: string;
}

interface ChatListProps {
  onSelectConversation: (conversationId: string, participant: any) => void;
  onNewConversation: () => void;
  selectedId?: string;
}

export function ChatList({ onSelectConversation, onNewConversation, selectedId }: ChatListProps) {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetchConversations();
  }, [user]);

  const fetchConversations = async () => {
    if (!user) return;
    
    try {
      // Get all conversations where the user is a participant
      const { data: participations, error: partError } = await supabase
        .from('conversation_participants')
        .select('conversation_id')
        .eq('user_id', user.id);

      if (partError) throw partError;

      const conversationIds = participations?.map(p => p.conversation_id) || [];
      
      if (conversationIds.length === 0) {
        setConversations([]);
        setIsLoading(false);
        return;
      }

      // Get conversation details with other participants
      const conversationsWithParticipants: Conversation[] = [];

      for (const convId of conversationIds) {
        // Get the other participant
        const { data: otherParticipant } = await supabase
          .from('conversation_participants')
          .select(`
            user_id,
            profiles:user_id (
              full_name,
              avatar_url
            )
          `)
          .eq('conversation_id', convId)
          .neq('user_id', user.id)
          .single();

        // Get last message
        const { data: lastMessage } = await supabase
          .from('messages')
          .select('content, created_at')
          .eq('conversation_id', convId)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        // Get conversation
        const { data: conv } = await supabase
          .from('conversations')
          .select('*')
          .eq('id', convId)
          .single();

        if (conv && otherParticipant) {
          conversationsWithParticipants.push({
            id: convId,
            updated_at: lastMessage?.created_at || conv.updated_at,
            participant: {
              id: otherParticipant.user_id,
              full_name: (otherParticipant.profiles as any)?.full_name || 'Utilisateur',
              avatar_url: (otherParticipant.profiles as any)?.avatar_url
            },
            lastMessage: lastMessage?.content
          });
        }
      }

      // Sort by last message time
      conversationsWithParticipants.sort((a, b) => 
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      );

      setConversations(conversationsWithParticipants);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.participant?.full_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full border-r border-border/50">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">Messages</h2>
          <Button variant="ghost" size="icon" onClick={onNewConversation}>
            <MessageSquarePlus className="h-5 w-5" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        {isLoading ? (
          <div className="p-4 text-center text-muted-foreground">Chargement...</div>
        ) : filteredConversations.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground">
            {searchQuery ? 'Aucun résultat' : 'Aucune conversation'}
          </div>
        ) : (
          filteredConversations.map((conv) => {
            const initials = conv.participant?.full_name
              ?.split(' ')
              .map(n => n[0])
              .join('')
              .toUpperCase() || 'U';

            return (
              <button
                key={conv.id}
                onClick={() => onSelectConversation(conv.id, conv.participant)}
                className={`w-full p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors text-left ${
                  selectedId === conv.id ? 'bg-muted/50' : ''
                }`}
              >
                <Avatar className="h-12 w-12">
                  <AvatarImage src={conv.participant?.avatar_url || ''} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-medium truncate">{conv.participant?.full_name}</p>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(conv.updated_at), { locale: fr })}
                    </span>
                  </div>
                  {conv.lastMessage && (
                    <p className="text-sm text-muted-foreground truncate">
                      {conv.lastMessage}
                    </p>
                  )}
                </div>
              </button>
            );
          })
        )}
      </ScrollArea>
    </div>
  );
}
