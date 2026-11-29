interface IncrementCountData {
    meal_id: string;
    title: string;
    img_url: string;
}

interface MealInfoProps {
    label: string;
    value?: string | number | null;
    flag?: string;
}

interface SavedMeal {
    meal_id: string;
    title: string;
    img_url: string;
    createdAt: string;
}

interface Version {
    id: string;
    version: string;
    notes: string[];
}

interface Versions {
    versions: Version[];
}

interface App {
    id: string;
    name: string;
    url: string;
    icon: keyof typeof import("@/constants/icons").icons;
}

interface Apps {
    apps: App[];
}
