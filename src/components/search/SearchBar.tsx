import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, X } from 'lucide-react';
import { faculties, departments, filieres, levels } from '@/lib/mock-data';
import { SearchFilters } from '@/types';

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  initialFilters?: SearchFilters;
}

export const SearchBar = ({ onSearch, initialFilters = {} }: SearchBarProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);

  const handleSearch = () => {
    onSearch(filters);
  };

  const clearFilters = () => {
    setFilters({});
    onSearch({});
  };

  const filteredDepartments = filters.facultyId
    ? departments.filter(d => d.facultyId === filters.facultyId)
    : departments;

  const filteredFilieres = filters.departmentId
    ? filieres.filter(f => f.departmentId === filters.departmentId)
    : filieres;

  const hasActiveFilters = Object.values(filters).some(v => v !== undefined && v !== '');

  return (
    <div className="w-full space-y-4">
      {/* Main Search */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by name, matricule, or email..."
            value={filters.query || ''}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            className="pl-10 h-12"
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <Button 
          variant="outline" 
          className="h-12 px-4"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-5 h-5" />
          {hasActiveFilters && (
            <span className="ml-2 w-2 h-2 rounded-full bg-secondary" />
          )}
        </Button>
        <Button onClick={handleSearch} className="h-12 px-6">
          Search
        </Button>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="p-4 rounded-lg border border-border bg-card animate-fade-up">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium">Advanced Filters</h4>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="w-4 h-4 mr-1" />
                Clear all
              </Button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Select
              value={filters.facultyId || ''}
              onValueChange={(value) => setFilters({ 
                ...filters, 
                facultyId: value || undefined,
                departmentId: undefined,
                filiereId: undefined
              })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Faculty" />
              </SelectTrigger>
              <SelectContent>
                {faculties.map(f => (
                  <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.departmentId || ''}
              onValueChange={(value) => setFilters({ 
                ...filters, 
                departmentId: value || undefined,
                filiereId: undefined
              })}
              disabled={!filters.facultyId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                {filteredDepartments.map(d => (
                  <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.filiereId || ''}
              onValueChange={(value) => setFilters({ ...filters, filiereId: value || undefined })}
              disabled={!filters.departmentId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filière" />
              </SelectTrigger>
              <SelectContent>
                {filteredFilieres.map(f => (
                  <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.level || ''}
              onValueChange={(value) => setFilters({ ...filters, level: value || undefined })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                {levels.map(l => (
                  <SelectItem key={l.id} value={l.code}>{l.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.yearEntry?.toString() || ''}
              onValueChange={(value) => setFilters({ ...filters, yearEntry: value ? parseInt(value) : undefined })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Year of Entry" />
              </SelectTrigger>
              <SelectContent>
                {[2024, 2023, 2022, 2021, 2020, 2019].map(year => (
                  <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}
    </div>
  );
};
