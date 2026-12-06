import { api } from "@/utils/requester";

import { EventDataType, eventSchema } from "../validators/events.schema";

const host = `${process.env.EXPO_PUBLIC_TRENDING_API_URL}/events`;

const endPoints = {
    getEvent: `${host}/`,
};

async function getEvent(): Promise<EventDataType> {
    const response = await api.get(endPoints.getEvent);

    const parsedResponse = eventSchema.safeParse(response);
    if (!parsedResponse.success) {
        throw new Error("Invalid event data");
    }

    return parsedResponse.data;
}

export const eventServices = {
    getEvent,
};
