import { Student } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar, BookOpen, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { faculties, departments, filieres, university } from '@/lib/mock-data';

interface StudentCardProps {
  student: Student;
}

export const StudentCard = ({ student }: StudentCardProps) => {
  const faculty = faculties.find(f => f.id === student.facultyId);
  const department = departments.find(d => d.id === student.departmentId);
  const filiere = filieres.find(f => f.id === student.filiereId);
  const universities = university.find(u => u.id === student.universityId);

  const initials = student.fullName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="group overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16 ring-2 ring-border group-hover:ring-secondary transition-colors">
            <AvatarImage src={student.profileImage} alt={student.fullName}  className="object-cover"/>
            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-foreground truncate">
                {student.fullName}
              </h3>
              <Badge variant="secondary" className="shrink-0">
                {student.level}
              </Badge>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3">
              {student.matricule}
            </p>

            <div className="space-y-1.5 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-secondary" />
                <span className="truncate">{universities?.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-secondary" />
                <span className="truncate">{filiere?.name || department?.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-secondary" />
                <span> {student.yearEntry}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <div className="flex gap-2">
            <Badge variant="outline" className="text-xs">
              {faculty?.code}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {department?.code}
            </Badge>
          </div>
          <Link to={`/students/${student.id}`}>
            <Button variant="ghost" size="sm">
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};
