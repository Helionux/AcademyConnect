import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockStudents, faculties, departments, filieres, levels, university } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { 
  User, 
  Mail, 
  Calendar, 
  Building2, 
  BookOpen, 
  GraduationCap,
  Edit,
  Save,
  Upload,
  MapPin,
  CheckCircle2
} from 'lucide-react';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();
  
  // Mock current user (first student)
  const [student, setStudent] = useState(mockStudents[0]);
  const [profileImage, setProfileImage] = useState(student.profileImage);

  const faculty = faculties.find(f => f.id === student.facultyId);
  const department = departments.find(d => d.id === student.departmentId);
  const filiere = filieres.find(f => f.id === student.filiereId);

  const initials = student.fullName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "Profile updated",
      description: "Your changes have been saved successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar isAuthenticated={true} />
      
      {/* Header */}
      <section className="pt-24 pb-12 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative group">
              <Avatar className="w-32 h-32 ring-4 ring-white/30">
                <AvatarImage src={profileImage} alt={student.fullName} />
                <AvatarFallback className="bg-secondary text-secondary-foreground text-3xl">
                  {initials}
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                  <Upload className="w-8 h-8 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 mb-2">
                <h1 className="font-serif text-3xl font-bold text-primary-foreground">
                  {student.fullName}
                </h1>
                {student.isVerified && (
                  <CheckCircle2 className="w-6 h-6 text-secondary" />
                )}
              </div>
              <p className="text-primary-foreground/80 mb-2">{student.matricule}</p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <Badge variant="secondary">{student.level}</Badge>
                <Badge variant="outline" className="bg-white/10 text-primary-foreground border-white/30">
                  {filiere?.name}
                </Badge>
              </div>
            </div>
            <div className="md:ml-auto">
              <Button
                variant={isEditing ? "secondary" : "glass"}
                onClick={isEditing ? handleSave : () => setIsEditing(true)}
              >
                {isEditing ? (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                ) : (
                  <>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="academic">Academic Info</TabsTrigger>
            </TabsList>

            <TabsContent value="personal">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-secondary" />
                    Information Personnelle
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Nom complet</Label>
                      {isEditing ? (
                        <Input 
                          value={student.fullName}
                          onChange={(e) => setStudent({ ...student, fullName: e.target.value })}
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <span>{student.fullName}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Adresse Email</Label>
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{student.email}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Date de naissance</Label>
                      {isEditing ? (
                        <Input 
                          type="date"
                          value={student.dateOfBirth}
                          onChange={(e) => setStudent({ ...student, dateOfBirth: e.target.value })}
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>{new Date(student.dateOfBirth).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Université</Label>
                      {isEditing ? (
                        <Input 
                          value={student.universityId}
                          onChange={(e) => setStudent({ ...student, universityId: e.target.value })}
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span>{student.universityId}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="academic">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-secondary" />
                    Informations Académiques
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Matricule</Label>
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                        <span className="font-mono">{student.matricule}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Faculté</Label>
                      {isEditing ? (
                        <Select value={student.facultyId}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {faculties.map(f => (
                              <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                          <Building2 className="w-4 h-4 text-muted-foreground" />
                          <span>{faculty?.name}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Department</Label>
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                        <span>{department?.name}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Filière</Label>
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                        <span>{filiere?.name}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Niveau</Label>
                      {isEditing ? (
                        <Select value={student.level}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {levels.map(l => (
                              <SelectItem key={l.id} value={l.code}>{l.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                          <GraduationCap className="w-4 h-4 text-muted-foreground" />
                          <span>{levels.find(l => l.code === student.level)?.name}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Année d'entrée</Label>
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{student.yearEntry}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Profile;
