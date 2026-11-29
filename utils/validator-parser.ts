import { z } from "zod";

export const parseArray = <T extends z.ZodType>(
    data: unknown,
    schema: T,
    resourceName: string,
): z.output<T>[] => {
    if (!Array.isArray(data)) {
        console.warn(`Invalid ${resourceName} response: expected array`);
        return [];
    }

    return data.flatMap((item, index) => {
        const result = schema.safeParse(item);

        if (!result.success) {
            console.warn(
                `Invalid ${resourceName} at index ${index}:`,
                result.error.issues,
            );

            return [];
        }

        return [result.data];
    });
};
