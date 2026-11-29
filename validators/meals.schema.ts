import { z } from "zod";

import { parseArray } from "@/utils/validator-parser";

const PLACEHOLDER_IMAGE = "https://placehold.co/500x400/0F0D23/A8B5DB.png";

const requiredText = (defaultVal: string) =>
    z
        .string()
        .nullish()
        .transform((value) => value?.trim() || defaultVal);

const idSchema = z.union([
    z.string().min(1),
    z.number().int().positive().transform(String),
]);

const optionalText = z.preprocess(
    (value) =>
        typeof value === "string" && value.trim() === "" ? null : value,
    z.string().nullable().optional(),
);

const optionalImgUrl = z.preprocess(
    (value) =>
        value === null || value === undefined || value === ""
            ? PLACEHOLDER_IMAGE
            : value,
    z.url().catch(PLACEHOLDER_IMAGE),
);

const optionalVideoUrl = z.preprocess(
    (value) =>
        value === null || value === undefined || value === "" ? null : value,
    z.url().nullable().optional().catch(null),
);

// Trending meal schemas
export const trendingMealSchema = z.object({
    meal_id: z.string().min(1),
    title: z.string().min(1),
    count: z.number().int().nonnegative(),
    img_url: z.url(),
});
export const trendingMealsArraySchema = z.array(trendingMealSchema);

export type TrendingMealDataType = z.infer<typeof trendingMealSchema>;
export type TrendingMealsArrayType = z.infer<typeof trendingMealsArraySchema>;

// Meal schemas and parser
export const mealSchema = z.object({
    idMeal: idSchema,
    strMeal: requiredText("Unknown Meal"),
    strCategory: optionalText,
    strCountry: optionalText,
    strInstructions: optionalText,
    strMealThumb: optionalImgUrl,
    strYoutube: optionalVideoUrl,
    strIngredient1: optionalText,
    strIngredient2: optionalText,
    strIngredient3: optionalText,
    strIngredient4: optionalText,
    strIngredient5: optionalText,
    strIngredient6: optionalText,
    strIngredient7: optionalText,
    strIngredient8: optionalText,
    strIngredient9: optionalText,
    strIngredient10: optionalText,
    strIngredient11: optionalText,
    strIngredient12: optionalText,
    strIngredient13: optionalText,
    strIngredient14: optionalText,
    strIngredient15: optionalText,
    strIngredient16: optionalText,
    strIngredient17: optionalText,
    strIngredient18: optionalText,
    strIngredient19: optionalText,
    strIngredient20: optionalText,
    strMeasure1: optionalText,
    strMeasure2: optionalText,
    strMeasure3: optionalText,
    strMeasure4: optionalText,
    strMeasure5: optionalText,
    strMeasure6: optionalText,
    strMeasure7: optionalText,
    strMeasure8: optionalText,
    strMeasure9: optionalText,
    strMeasure10: optionalText,
    strMeasure11: optionalText,
    strMeasure12: optionalText,
    strMeasure13: optionalText,
    strMeasure14: optionalText,
    strMeasure15: optionalText,
    strMeasure16: optionalText,
    strMeasure17: optionalText,
    strMeasure18: optionalText,
    strMeasure19: optionalText,
    strMeasure20: optionalText,
});
export const mealsArraySchema = z.object({
    meals: z.array(mealSchema),
});
export type MealDataType = z.infer<typeof mealSchema>;
export type MealsArrayType = z.infer<typeof mealsArraySchema>;

export const parseMealsArray = (data: unknown): MealsArrayType => {
    if (typeof data !== "object" || data === null || !("meals" in data)) {
        return { meals: [] };
    }

    return {
        meals: parseArray(data.meals, mealSchema, "meal"),
    };
};

// Ingredient schemas and parser
export const ingredientSchema = z.object({
    idIngredient: idSchema,
    strIngredient: requiredText("Unknown Ingredient"),
    strDescription: optionalText,
    strThumb: optionalImgUrl,
    strType: optionalText,
});
export const ingredientsArraySchema = z.object({
    meals: z.array(ingredientSchema),
});
export type IngredientDataType = z.infer<typeof ingredientSchema>;
export type IngredientsArrayType = z.infer<typeof ingredientsArraySchema>;

export const parseIngredientsArray = (data: unknown): IngredientsArrayType => {
    if (typeof data !== "object" || data === null || !("meals" in data)) {
        return { meals: [] };
    }

    return {
        meals: parseArray(data.meals, ingredientSchema, "ingredient"),
    };
};

// Simple category schemas and parser
export const simpleCategorySchema = z.object({
    strCategory: z.string().trim().min(1),
});
export const simpleCategoryArraySchema = z.object({
    meals: z.array(simpleCategorySchema),
});
export type SimpleCategoryDataType = z.infer<typeof simpleCategorySchema>;
export type SimpleCategoriesArrayType = z.infer<
    typeof simpleCategoryArraySchema
>;

export const parseSimpleCategoryArray = (
    data: unknown,
): SimpleCategoriesArrayType => {
    if (typeof data !== "object" || data === null || !("meals" in data)) {
        return { meals: [] };
    }

    return {
        meals: parseArray(data.meals, simpleCategorySchema, "simple category"),
    };
};

// Category schemas and parser
export const categorySchema = z.object({
    idCategory: idSchema,
    strCategory: requiredText("Unknown Category"),
    strCategoryDescription: optionalText,
    strCategoryThumb: optionalImgUrl,
});
export const categoriesArraySchema = z.object({
    categories: z.array(categorySchema),
});
export type CategoryDataType = z.infer<typeof categorySchema>;
export type CategoriesArrayType = z.infer<typeof categoriesArraySchema>;

export const parseCategoriesArray = (data: unknown): CategoriesArrayType => {
    if (typeof data !== "object" || data === null || !("categories" in data)) {
        return { categories: [] };
    }

    return {
        categories: parseArray(data.categories, categorySchema, "category"),
    };
};
