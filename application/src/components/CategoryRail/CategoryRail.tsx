import Chip from "@mui/material/Chip";
import { useTranslation } from "react-i18next";
import { CategoryRailRoot } from "@/components/CategoryRail/CategoryRail.style";
import { CATEGORIES } from "@/data/generator";

export interface CategoryRailProps {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export const CategoryRail = ({
  selectedCategory,
  onSelectCategory,
}: CategoryRailProps) => {
  const { t } = useTranslation();

  return (
    <CategoryRailRoot data-testid="category-rail">
      <Chip
        label={t("category.all")}
        color={selectedCategory === null ? "primary" : "default"}
        onClick={() => onSelectCategory(null)}
      />
      {CATEGORIES.map((category) => (
        <Chip
          key={category}
          label={category}
          color={selectedCategory === category ? "primary" : "default"}
          onClick={() => onSelectCategory(category)}
        />
      ))}
    </CategoryRailRoot>
  );
};
