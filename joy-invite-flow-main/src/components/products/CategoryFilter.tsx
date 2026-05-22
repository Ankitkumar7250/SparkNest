import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { SubCategory } from '@/data/categories';

interface Props {
  categories: SubCategory[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}

export default function CategoryFilter({ categories, selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={selected === null ? 'default' : 'outline'}
        size="sm"
        onClick={() => onSelect(null)}
        className={cn('rounded-full')}
      >
        All
      </Button>
      {categories.map((c) => (
        <Button
          key={c.id}
          variant={selected === c.id ? 'default' : 'outline'}
          size="sm"
          onClick={() => onSelect(c.id)}
          className={cn('rounded-full')}
        >
          {c.icon} {c.name}
        </Button>
      ))}
    </div>
  );
}
