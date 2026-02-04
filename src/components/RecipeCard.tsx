import Image from 'next/image';
import Link from 'next/link';
import { Recipe } from '@/lib/data/recipes';

export function RecipeCard({ recipe, servings }: { recipe: Recipe; servings: number }) {
  return (
    <Link href={`/recipe/${recipe.id}`} className="card block overflow-hidden">
      <div className="relative h-40 w-full">
        <Image src={recipe.image} alt={recipe.title} fill className="object-cover" />
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">{recipe.title}</h3>
          <span className="text-xs text-slate-500">{recipe.timeMinutes} min</span>
        </div>
        <p className="text-sm text-slate-600">{recipe.description}</p>
        <div className="flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <span key={tag} className="badge">
              {tag.replace('-', ' ')}
            </span>
          ))}
        </div>
        <div className="text-xs text-slate-500">
          Scaled for {servings} servings
        </div>
      </div>
    </Link>
  );
}
