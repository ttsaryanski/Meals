import { api } from "@/utils/requester";

import {
    CategoriesArrayType,
    IngredientsArrayType,
    MealsArrayType,
    SimpleCategoriesArrayType,
    mealsArraySchema,
    parseCategoriesArray,
    parseIngredientsArray,
    parseMealsArray,
    parseSimpleCategoryArray,
} from "@/validators/meals.schema";

export const host = `${process.env.EXPO_PUBLIC_BASE_URL}/${process.env.EXPO_PUBLIC_API_KEY}`;

const endPoints = {
    random: `${host}/randomselection.php`,
    latest: `${host}/latest.php`,
    searchByName: (query: string) =>
        `${host}/search.php?s=${encodeURIComponent(query)}`,
    searchByFirstLetter: (letter: string) =>
        `${host}/search.php?f=${encodeURIComponent(letter)}`,
    detailsById: (query: string) => `${host}/lookup.php?i=${query}`,
    filterByIngredient: (ingredient: string) =>
        `${host}/filter.php?i=${ingredient}`,
    filterByCategory: (category: string) => `${host}/filter.php?c=${category}`,
    filterByCountry: (type: string) => `${host}/filter.php?a=${type}`,
    listOptions: (option: string) => `${host}/list.php?${option}=list`,
    listCategories: `${host}/categories.php`,
};

async function getRandom(): Promise<MealsArrayType> {
    const response = await api.get(endPoints.random);

    return parseMealsArray(response);
}

async function getLatest(): Promise<MealsArrayType> {
    const response = await api.get(endPoints.latest);

    return parseMealsArray(response);
}

async function searchByName(query: string): Promise<MealsArrayType> {
    const response = await api.get(endPoints.searchByName(query));

    return parseMealsArray(response);
}

async function searchByFirstLetter(letter: string): Promise<MealsArrayType> {
    const response = await api.get(endPoints.searchByFirstLetter(letter));

    return parseMealsArray(response);
}

async function getDetails(query: string): Promise<MealsArrayType> {
    const response = await api.get(endPoints.detailsById(query));

    const parsedResponse = mealsArraySchema.safeParse(response);
    if (!parsedResponse.success) {
        throw new Error("Invalid meal details data");
    }

    return parsedResponse.data;
}

async function filterByCountry(type: string): Promise<MealsArrayType> {
    const response = await api.get(endPoints.filterByCountry(type));

    return parseMealsArray(response);
}

async function filterByCategory(category: string): Promise<MealsArrayType> {
    const response = await api.get(endPoints.filterByCategory(category));

    return parseMealsArray(response);
}

async function filterByIngredient(ingredient: string): Promise<MealsArrayType> {
    const response = await api.get(endPoints.filterByIngredient(ingredient));

    return parseMealsArray(response);
}

async function getIngredientList(
    option: string,
): Promise<IngredientsArrayType> {
    const response = await api.get(endPoints.listOptions(option));

    return parseIngredientsArray(response);
}

async function getSympleCategoryList(
    option: string,
): Promise<SimpleCategoriesArrayType> {
    const response = await api.get(endPoints.listOptions(option));

    return parseSimpleCategoryArray(response);
}

async function listCategories(): Promise<CategoriesArrayType> {
    const response = await api.get(endPoints.listCategories);

    return parseCategoriesArray(response);
}

export const mealServices = {
    getRandom,
    getLatest,
    searchByName,
    searchByFirstLetter,
    getDetails,
    filterByCountry,
    filterByCategory,
    filterByIngredient,
    getIngredientList,
    getSympleCategoryList,
    listCategories,
};
