export interface IncrementCountData {
    meal_id: string;
    title: string;
    img_url: string;
}

export interface MealInfoProps {
    label: string;
    value?: string | number | null;
    flag?: string;
}

export interface SavedMeal {
    meal_id: string;
    title: string;
    img_url: string;
    createdAt: string;
}

export interface Version {
    id: string;
    version: string;
    notes: string[];
}

export interface Versions {
    versions: Version[];
}

export interface App {
    id: string;
    name: string;
    url: string;
    icon: keyof typeof import("@/constants/icons").icons;
}

export interface Apps {
    apps: App[];
}

export interface Session {
    isSessionActive: boolean;
    isEffectEnabled: boolean;
    event: string;
    settings: {
        count: number;
        duration: number;
        minSize: number;
        maxSize: number;
        imageScale: number;
    } | null;
    lastChecked: string | null;
}

export interface Effect {
    event: string;
    settings: {
        count: number;
        duration: number;
        minSize: number;
        maxSize: number;
        imageScale: number;
    } | null;
}
