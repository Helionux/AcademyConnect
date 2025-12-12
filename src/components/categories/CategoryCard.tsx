import { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  title: string;
  description?: string;
  icon: LucideIcon;
  count?: number;
  href: string;
  color?: 'primary' | 'secondary' | 'accent';
}

export const CategoryCard = ({ 
  title, 
  description, 
  icon: Icon, 
  count, 
  href,
  color = 'primary'
}: CategoryCardProps) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground',
    secondary: 'bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground',
    accent: 'bg-accent text-accent-foreground group-hover:bg-primary group-hover:text-primary-foreground',
  };

  return (
    <Link to={href}>
      <Card className="group overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className={cn(
              "p-3 rounded-xl transition-all duration-300",
              colorClasses[color]
            )}>
              <Icon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {title}
              </h3>
              {description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {description}
                </p>
              )}
              {count !== undefined && (
                <p className="text-sm font-medium text-secondary mt-2">
                  {count} students
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
