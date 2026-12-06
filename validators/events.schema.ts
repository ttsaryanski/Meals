import { z } from "zod";

export const eventSchema = z.object({
    event: z.string().min(1),
    enabled: z.boolean(),
    settings: z
        .object({
            count: z.number(),
            duration: z.number(),
            minSize: z.number(),
            maxSize: z.number(),
            imageScale: z.number(),
        })
        .nullable(),
});
export type EventDataType = z.infer<typeof eventSchema>;
