import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

interface Profile {
  user_id: string;
  full_name: string;
  avatar_url: string | null;
  faculty: string | null;
  department: string | null;
}

interface NewConversationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConversationCreated: (conversationId: string, participant: any) => void;
}

export function NewConversationDialog({ open, onOpenChange, onConversationCreated }: NewConversationDialogProps) {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<Profile[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (open && searchQuery.length > 1) {
      searchUsers();
    }
  }, [searchQuery, open]);

  const searchUsers = async () => {
    if (!user) return;
    setIsLoading(true);

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('user_id, full_name, avatar_url, faculty, department')
        .neq('user_id', user.id)
        .ilike('full_name', `%${searchQuery}%`)
        .limit(20);

      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error searching users:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const startConversation = async (selectedUser: Profile) => {
    if (!user) return;

    try {
      // Check if conversation already exists
      const { data: existingParticipations } = await supabase
        .from('conversation_participants')
        .select('conversation_id')
        .eq('user_id', user.id);

      for (const part of existingParticipations || []) {
        const { data: otherPart } = await supabase
          .from('conversation_participants')
          .select('user_id')
          .eq('conversation_id', part.conversation_id)
          .eq('user_id', selectedUser.user_id)
          .maybeSingle();

        if (otherPart) {
          // Conversation exists
          onConversationCreated(part.conversation_id, {
            id: selectedUser.user_id,
            full_name: selectedUser.full_name,
            avatar_url: selectedUser.avatar_url
          });
          onOpenChange(false);
          return;
        }
      }

      // Create new conversation
      const { data: newConv, error: convError } = await supabase
        .from('conversations')
        .insert({})
        .select()
        .single();

      if (convError) throw convError;

      // Add participants
      const { error: partError } = await supabase
        .from('conversation_participants')
        .insert([
          { conversation_id: newConv.id, user_id: user.id },
          { conversation_id: newConv.id, user_id: selectedUser.user_id }
        ]);

      if (partError) throw partError;

      onConversationCreated(newConv.id, {
        id: selectedUser.user_id,
        full_name: selectedUser.full_name,
        avatar_url: selectedUser.avatar_url
      });
      onOpenChange(false);
    } catch (error: any) {
      toast.error('Erreur lors de la création de la conversation');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nouvelle conversation</DialogTitle>
        </DialogHeader>
        
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un étudiant..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <ScrollArea className="max-h-80">
          {isLoading ? (
            <div className="p-4 text-center text-muted-foreground">Recherche...</div>
          ) : searchQuery.length < 2 ? (
            <div className="p-4 text-center text-muted-foreground">
              Tapez au moins 2 caractères pour rechercher
            </div>
          ) : users.length === 0 ? (
            <div className="p-4 text-center text-muted-foreground">Aucun résultat</div>
          ) : (
            users.map((profile) => {
              const initials = profile.full_name
                ?.split(' ')
                .map(n => n[0])
                .join('')
                .toUpperCase() || 'U';

              return (
                <button
                  key={profile.user_id}
                  onClick={() => startConversation(profile)}
                  className="w-full p-3 flex items-center gap-3 hover:bg-muted/50 transition-colors rounded-lg text-left"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={profile.avatar_url || ''} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{profile.full_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {profile.faculty && `${profile.faculty}`}
                      {profile.department && ` • ${profile.department}`}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
