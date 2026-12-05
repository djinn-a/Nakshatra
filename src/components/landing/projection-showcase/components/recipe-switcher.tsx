import { LAYOUT_RECIPES, type LayoutRecipeId } from "../../data/studio-composition";

interface RecipeSwitcherProps {
  recipeId: LayoutRecipeId;
  onSelectRecipe: (id: LayoutRecipeId) => void;
}

export function RecipeSwitcher({ recipeId, onSelectRecipe }: RecipeSwitcherProps) {
  return (
    <div className="relative z-20 flex flex-wrap items-center justify-center gap-2 px-3 pb-5 pt-2">
      {LAYOUT_RECIPES.map((item) => {
        const active = item.id === recipeId;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelectRecipe(item.id)}
            className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B758] sm:min-h-0 ${
              active
                ? "border border-[#E8B758]/55 bg-[#E8B758]/16 text-[#F6D58D]"
                : "border border-white/[0.06] bg-white/[0.02] text-[#949DB0] hover:border-white/15 hover:text-[#F4F6FA]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

