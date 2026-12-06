import { createContext, useContext, useEffect, useState } from "react";

import { eventServices } from "@/services/eventServices";
import {
    deleteLocalSession,
    getLastChecked,
    getLocalSession,
    saveLastChecked,
    saveLocalSession,
} from "@/utils/storage";

import type { Effect, Session } from "@/interfaces/interfaces";
import type { EventDataType } from "@/validators/events.schema";
import type { ReactNode } from "react";

interface EffectsProviderProps {
    children: ReactNode;
}
interface EffectsContextType {
    isSessionActive: boolean;
    isEffectEnabled: boolean;
    toggleEffect: (value: boolean) => Promise<void>;
    effect: Effect | null;
}

const EffectsContext = createContext<EffectsContextType>({
    isSessionActive: false,
    isEffectEnabled: false,
    toggleEffect: async () => {},
    effect: null,
});

const getToday = () => new Date().toLocaleDateString("en-CA");

export const EffectsProvider = ({ children }: EffectsProviderProps) => {
    const [isSessionActive, setIsSessionActive] = useState(false);
    const [isEffectEnabled, setIsEffectEnabled] = useState(false);
    const [effect, setEffect] = useState<Effect | null>(null);

    useEffect(() => {
        let isMounted = true;

        const initializeSession = async () => {
            try {
                const localSession = await getLocalSession();

                if (!isMounted) return;

                if (localSession) {
                    setIsSessionActive(localSession.isSessionActive);
                    setIsEffectEnabled(localSession.isEffectEnabled);
                    setEffect({
                        event: localSession.event,
                        settings: localSession.settings,
                    });
                }

                const lastChecked = await getLastChecked();
                const today = getToday();

                if (!isMounted) return;

                if (lastChecked === today) return;

                const response: EventDataType | null =
                    await eventServices.getEvent();

                if (!isMounted) return;

                if (!response || !response.enabled) {
                    await deleteLocalSession();
                    await saveLastChecked(today);

                    if (!isMounted) return;

                    setIsSessionActive(false);
                    setIsEffectEnabled(false);
                    setEffect(null);

                    return;
                }

                const isSameEvent =
                    localSession?.event === response.event &&
                    localSession?.isSessionActive === true;

                const effectEnabled = isSameEvent
                    ? localSession.isEffectEnabled
                    : true;

                const newSession: Session = {
                    isSessionActive: response.enabled,
                    isEffectEnabled: effectEnabled,
                    event: response.event,
                    settings: response.settings,
                    lastChecked: today,
                };

                await saveLocalSession(newSession);
                await saveLastChecked(today);

                if (!isMounted) return;

                setIsSessionActive(response.enabled);
                setIsEffectEnabled(effectEnabled);
                setEffect({
                    event: response.event,
                    settings: response.settings,
                });
            } catch (error) {
                console.error("Session initialization error:", error);
            }
        };

        initializeSession();

        return () => {
            isMounted = false;
        };
    }, []);

    const toggleEffect = async (value: boolean) => {
        setIsEffectEnabled(value);

        try {
            const session = await getLocalSession();

            if (!session) return;

            await saveLocalSession({
                ...session,
                isEffectEnabled: value,
            });
        } catch (error) {
            console.error("Saving effect preference error:", error);
        }
    };

    return (
        <EffectsContext.Provider
            value={{
                isSessionActive,
                isEffectEnabled,
                toggleEffect,
                effect,
            }}
        >
            {children}
        </EffectsContext.Provider>
    );
};

export const useEffects = () => useContext(EffectsContext);
