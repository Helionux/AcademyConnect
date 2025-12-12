import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CreatePost } from '@/components/social/CreatePost';
import { PostCard } from '@/components/social/PostCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, RefreshCw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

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

export default function Feed() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<unknown>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchPosts();
      fetchUserProfile();
    }
  }, [user]);

  const fetchUserProfile = async () => {
    if (!user) return;
    
    const { data } = await supabase
      .from('profiles')
      .select('full_name, avatar_url')
      .eq('user_id', user.id)
      .maybeSingle();
    
    setUserProfile(data);
  };

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      const { data: postsData, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      // Fetch profiles for each post
      const postsWithProfiles: Post[] = [];
      for (const post of postsData || []) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('full_name, avatar_url, faculty, department')
          .eq('user_id', post.user_id)
          .maybeSingle();
        
        postsWithProfiles.push({
          ...post,
          profiles: profile
        });
      }

      setPosts(postsWithProfiles);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setIsLoading(false);
    }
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
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-2xl">
        <div className="space-y-6">
          {/* Create Post */}
          <CreatePost onPostCreated={fetchPosts} userProfile={userProfile} />

          {/* Feed Header */}
          <div className="flex items-center justify-between">
            <Tabs defaultValue="recent" className="w-full">
              <div className="flex items-center justify-between">
                <TabsList>
                  <TabsTrigger value="recent">Récents</TabsTrigger>
                  <TabsTrigger value="popular">Populaires</TabsTrigger>
                </TabsList>
                <Button variant="ghost" size="icon" onClick={fetchPosts}>
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>

              <TabsContent value="recent" className="mt-6 space-y-4">
                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : posts.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">Aucune publication pour le moment</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Soyez le premier à publier!
                    </p>
                  </div>
                ) : (
                  posts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      onDelete={fetchPosts}
                      onUpdate={fetchPosts}
                    />
                  ))
                )}
              </TabsContent>

              <TabsContent value="popular" className="mt-6 space-y-4">
                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  [...posts]
                    .sort((a, b) => b.likes_count - a.likes_count)
                    .map((post) => (
                      <PostCard
                        key={post.id}
                        post={post}
                        onDelete={fetchPosts}
                        onUpdate={fetchPosts}
                      />
                    ))
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
