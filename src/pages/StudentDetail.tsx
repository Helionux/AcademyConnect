import { useParams, Link } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { mockStudents, faculties, departments, filieres, levels, university } from '@/lib/mock-data';
import { 
  ArrowLeft,
  Mail, 
  Calendar, 
  Building2, 
  BookOpen, 
  GraduationCap,
  MapPin,
  CheckCircle2,
  MessageCircle,
  UserPlus
} from 'lucide-react';

const StudentDetail = () => {
  const { id } = useParams();
  const student = mockStudents.find(s => s.id === id);

  if (!student) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Student not found</h1>
          <Link to="/search">
            <Button>Back to Search</Button>
          </Link>
        </div>
      </div>
    );
  }

  const faculty = faculties.find(f => f.id === student.facultyId);
  const department = departments.find(d => d.id === student.departmentId);
  const filiere = filieres.find(f => f.id === student.filiereId);
  const level = levels.find(l => l.code === student.level);
  const universities = university.find(u => u.id === student.universityId);

  const initials = student.fullName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Back Button */}
      <div className="pt-20 bg-muted/50">
        <div className="container mx-auto px-4 py-4">
          <Link to="/search">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Search
            </Button>
          </Link>
        </div>
      </div>

      {/* Profile Header */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <Avatar className="w-40 h-40 ring-4 ring-background shadow-elevated">
              <AvatarImage src={student.profileImage} alt={student.fullName} />
              <AvatarFallback className="bg-primary text-primary-foreground text-4xl">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  {student.fullName}
                </h1>
                {student.isVerified && (
                  <CheckCircle2 className="w-6 h-6 text-success" />
                )}
              </div>
              
              <p className="text-lg text-muted-foreground mb-4 font-mono">
                {student.matricule}
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-6">
                <Badge className="bg-primary text-primary-foreground">{level?.name}</Badge>
                <Badge variant="secondary">{filiere?.name}</Badge>
                <Badge variant="outline">{faculty?.code}</Badge>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <Button>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Connect
                </Button>
                <Button variant="outline">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Details */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Personal Info */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-secondary" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{student.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Date of Birth</p>
                    <p className="font-medium">{new Date(student.dateOfBirth).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">University</p>
                    <p className="font-medium">{universities?.name}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Academic Info */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-secondary" />
                  Academic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <Building2 className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Faculty</p>
                    <p className="font-medium">{faculty?.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <BookOpen className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Department</p>
                    <p className="font-medium">{department?.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <GraduationCap className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Program (Filière)</p>
                    <p className="font-medium">{filiere?.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Year of Entry</p>
                    <p className="font-medium">{student.yearEntry}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default StudentDetail;
