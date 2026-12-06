import type { MealDataType } from "@/validators/meals.schema";

type Ingredient = {
    name: string;
    measure: string | null;
};

export const extractIngredients = (meal: MealDataType): Ingredient[] => {
    if (!meal) {
        return [];
    }

    const ingredients: Ingredient[] = [];

    for (let i = 1; i <= 20; i++) {
        const name = meal[`strIngredient${i}` as keyof MealDataType];
        const measure = meal[`strMeasure${i}` as keyof MealDataType];

        if (name) {
            ingredients.push({
                name: name as string,
                measure: measure as string | null,
            });
        }
    }
    return ingredients;
};

export const extractIngredientNames = (name: string): string => {
    const result = name.toLowerCase().replace(/\s+/g, "_");
    return result;
};
