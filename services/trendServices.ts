import { api } from "@/utils/requester";

import type { IncrementCountData } from "@/interfaces/interfaces";
import {
    TrendingMealDataType,
    trendingMealsArraySchema,
} from "@/validators/meals.schema";

const host = `${process.env.EXPO_PUBLIC_TRENDING_API_URL}/meals`;

const endPoints = {
    trend: `${host}/top`,
    increment: `${host}/increment`,
};

async function getTrending(): Promise<TrendingMealDataType[]> {
    const response = await api.get(endPoints.trend);

    const parsedResponse = trendingMealsArraySchema.safeParse(response);
    if (!parsedResponse.success) {
        throw new Error("Invalid trending meals data");
    }

    return parsedResponse.data;
}

async function incrementCount(data: IncrementCountData): Promise<void> {
    await api.post(endPoints.increment, data);
}

export const trendServices = { getTrending, incrementCount };
