import type { SavedMeal, Session } from "@/interfaces/interfaces";
import AsyncStorage from "@react-native-async-storage/async-storage";

const MEALS_KEY = "meals";
const SESSION_KEY = "session";
const LAST_CHECKED_KEY = "lastChecked";

export const getLocalSavedMeals = async (): Promise<SavedMeal[]> => {
    const data = await AsyncStorage.getItem(MEALS_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveLocalMeal = async (
    meal: Omit<SavedMeal, "createdAt">,
): Promise<SavedMeal> => {
    const meals = await getLocalSavedMeals();
    const newMeal: SavedMeal = {
        ...meal,
        createdAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify([newMeal, ...meals]));
    return newMeal;
};

export const deleteLocalMeal = async (id: string): Promise<void> => {
    const meals = await getLocalSavedMeals();
    const filtered = meals.filter((meal) => meal.meal_id != id);
    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(filtered));
};

export const deleteAllLocalMeals = async (): Promise<void> => {
    await AsyncStorage.removeItem(MEALS_KEY);
};

export const getLocalSession = async (): Promise<Session | null> => {
    const data = await AsyncStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
};

export const saveLocalSession = async (session: Session): Promise<void> => {
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const deleteLocalSession = async (): Promise<void> => {
    await AsyncStorage.removeItem(SESSION_KEY);
};

export const getLastChecked = async (): Promise<string | null> => {
    return AsyncStorage.getItem(LAST_CHECKED_KEY);
};

export const saveLastChecked = async (date: string): Promise<void> => {
    await AsyncStorage.setItem(LAST_CHECKED_KEY, date);
};
