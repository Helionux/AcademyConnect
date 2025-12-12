import { useState, useEffect } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share2, MoreHorizontal, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { CommentSection } from './CommentSection';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Post {
  id: string;
  content: string;
  image_url: string | null;
  likes_count: number;
  comments_count: number;
  shares_count: number;
  created_at: string;
  user_id: string;
  profiles?: {
    full_name: string;
    avatar_url: string | null;
    faculty: string | null;
    department: string | null;
  } | null;
}

interface PostCardProps {
  post: Post;
  onDelete?: () => void;
  onUpdate?: () => void;
}

export function PostCard({ post, onDelete, onUpdate }: PostCardProps) {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [showComments, setShowComments] = useState(false);
  const [commentsCount, setCommentsCount] = useState(post.comments_count);

  const isOwner = user?.id === post.user_id;

  const initials = post.profiles?.full_name
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase() || 'U';

  useEffect(() => {
    if (user) {
      checkIfLiked();
    }
  }, [user, post.id]);

  const checkIfLiked = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('likes')
      .select('id')
      .eq('post_id', post.id)
      .eq('user_id', user.id)
      .maybeSingle();
    setIsLiked(!!data);
  };

  const handleLike = async () => {
    if (!user) {
      toast.error('Connectez-vous pour aimer cette publication');
      return;
    }

    try {
      if (isLiked) {
        await supabase
          .from('likes')
          .delete()
          .eq('post_id', post.id)
          .eq('user_id', user.id);
        setLikesCount(prev => prev - 1);
      } else {
        await supabase
          .from('likes')
          .insert({ post_id: post.id, user_id: user.id });
        setLikesCount(prev => prev + 1);
      }
      setIsLiked(!isLiked);
    } catch (error: any) {
      toast.error('Erreur lors du like');
    }
  };

  const handleShare = async () => {
    if (!user) {
      toast.error('Connectez-vous pour partager');
      return;
    }

    try {
      await supabase
        .from('shares')
        .insert({ post_id: post.id, user_id: user.id });
      
      await navigator.clipboard.writeText(`${window.location.origin}/post/${post.id}`);
      toast.success('Lien copié! Publication partagée');
      onUpdate?.();
    } catch (error: any) {
      toast.error('Erreur lors du partage');
    }
  };

  const handleDelete = async () => {
    if (!isOwner) return;

    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', post.id);

      if (error) throw error;
      toast.success('Publication supprimée');
      onDelete?.();
    } catch (error: any) {
      toast.error('Erreur lors de la suppression');
    }
  };

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
      <CardHeader className="flex flex-row items-start justify-between p-4 pb-2">
        <div className="flex gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={post.profiles?.avatar_url || ''} />
            <AvatarFallback className="bg-primary/10 text-primary">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-foreground">{post.profiles?.full_name || 'Utilisateur'}</p>
            <p className="text-xs text-muted-foreground">
              {post.profiles?.faculty && `${post.profiles.faculty}`}
              {post.profiles?.department && ` • ${post.profiles.department}`}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: fr })}
            </p>
          </div>
        </div>
        
        {isOwner && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleDelete} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </CardHeader>
      
      <CardContent className="p-4 pt-2">
        <p className="whitespace-pre-wrap text-foreground">{post.content}</p>
        {post.image_url && (
          <img 
            src={post.image_url} 
            alt="Post" 
            className="mt-3 rounded-lg w-full max-h-96 object-cover"
          />
        )}
      </CardContent>
      
      <CardFooter className="flex flex-col p-0">
        <div className="flex w-full border-t border-border/50">
          <Button
            variant="ghost"
            className={`flex-1 rounded-none gap-2 ${isLiked ? 'text-red-500' : 'text-muted-foreground'}`}
            onClick={handleLike}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
            {likesCount > 0 && likesCount}
          </Button>
          <Button
            variant="ghost"
            className="flex-1 rounded-none gap-2 text-muted-foreground"
            onClick={() => setShowComments(!showComments)}
          >
            <MessageCircle className="h-4 w-4" />
            {commentsCount > 0 && commentsCount}
          </Button>
          <Button
            variant="ghost"
            className="flex-1 rounded-none gap-2 text-muted-foreground"
            onClick={handleShare}
          >
            <Share2 className="h-4 w-4" />
            {post.shares_count > 0 && post.shares_count}
          </Button>
        </div>
        
        {showComments && (
          <CommentSection 
            postId={post.id} 
            onCommentAdded={() => setCommentsCount(prev => prev + 1)}
          />
        )}
      </CardFooter>
    </Card>
  );
}
