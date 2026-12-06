import SeasonEffects from "@/components/season-effects";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { EffectsProvider } from "@/contexts/EffectsContext";

import "./global.css";

export default function RootLayout() {
    return (
        <EffectsProvider>
            <StatusBar hidden />

            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

                <Stack.Screen
                    name="meals/[id]"
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="ingredients/[ingredient]"
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="ingredients/list/[ingredient]"
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="categories/[category]"
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="countries/[country]"
                    options={{ headerShown: false }}
                />
            </Stack>

            <SeasonEffects />
        </EffectsProvider>
    );
}
