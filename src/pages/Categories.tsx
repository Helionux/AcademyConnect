import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CategoryCard } from '@/components/categories/CategoryCard';
import { faculties, departments, levels, mockStudents } from '@/lib/mock-data';
import { Building2, BookOpen, GraduationCap, Calendar, Layers } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Categories = () => {
  const getStudentCount = (type: string, id: string) => {
    return mockStudents.filter(s => {
      switch (type) {
        case 'faculty': return s.facultyId === id;
        case 'department': return s.departmentId === id;
        case 'level': return s.level === id;
        default: return false;
      }
    }).length;
  };

  const years = [2024, 2023, 2022, 2021, 2020, 2019];
  const getYearCount = (year: number) => mockStudents.filter(s => s.yearEntry === year).length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="pt-24 pb-12 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Browse Categories
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Explore students organized by faculties, departments, academic levels, and year of entry.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="faculties" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-8">
              <TabsTrigger value="faculties" className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                <span className="hidden sm:inline">Faculties</span>
              </TabsTrigger>
              <TabsTrigger value="departments" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Departments</span>
              </TabsTrigger>
              <TabsTrigger value="levels" className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span className="hidden sm:inline">Levels</span>
              </TabsTrigger>
              <TabsTrigger value="years" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Years</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="faculties">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {faculties.map((faculty, i) => (
                  <CategoryCard
                    key={faculty.id}
                    title={faculty.name}
                    description={faculty.description}
                    icon={Building2}
                    count={getStudentCount('faculty', faculty.id)}
                    href={`/search?facultyId=${faculty.id}`}
                    color={i % 2 === 0 ? 'primary' : 'secondary'}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="departments">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments.map((dept, i) => (
                  <CategoryCard
                    key={dept.id}
                    title={dept.name}
                    description={dept.description}
                    icon={BookOpen}
                    count={getStudentCount('department', dept.id)}
                    href={`/search?departmentId=${dept.id}`}
                    color={i % 2 === 0 ? 'secondary' : 'primary'}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="levels">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {levels.map((level, i) => (
                  <CategoryCard
                    key={level.id}
                    title={level.name}
                    description={`Academic level ${level.code}`}
                    icon={GraduationCap}
                    count={getStudentCount('level', level.code)}
                    href={`/search?level=${level.code}`}
                    color={i % 2 === 0 ? 'primary' : 'secondary'}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="years">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {years.map((year, i) => (
                  <CategoryCard
                    key={year}
                    title={`Class of ${year}`}
                    description={`Students who enrolled in ${year}`}
                    icon={Calendar}
                    count={getYearCount(year)}
                    href={`/search?yearEntry=${year}`}
                    color={i % 2 === 0 ? 'secondary' : 'primary'}
                  />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Categories;
