import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SearchBar } from '@/components/search/SearchBar';
import { StudentCard } from '@/components/students/StudentCard';
import { getStudentsByFilter, mockStudents } from '@/lib/mock-data';
import { SearchFilters, Student } from '@/types';
import { Users, Search as SearchIcon } from 'lucide-react';

const SearchPage = () => {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (filters: SearchFilters) => {
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      const results = getStudentsByFilter(filters);
      setStudents(results);
      setIsSearching(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="pt-24 pb-12 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Find Students
            </h1>
            <p className="text-primary-foreground/80">
              Search by name, matricule, department, or use advanced filters to find exactly who you're looking for.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-5 h-5" />
              <span>{students.length} students found</span>
            </div>
          </div>

          {isSearching ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary" />
            </div>
          ) : students.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {students.map(student => (
                <StudentCard key={student.id} student={student} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <SearchIcon className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">No students found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search filters or search terms.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SearchPage;
