import { View } from "react-native";
import { Snowfall } from "react-native-snowfall";

import { useEffects } from "../contexts/EffectsContext";

import { effects } from "../constants/effects";

const SeasonEffects = () => {
    const { isSessionActive, isEffectEnabled, effect } = useEffects();

    if (!isSessionActive || !isEffectEnabled || !effect) {
        return null;
    }

    const imagePath = effects[effect.event as keyof typeof effects];

    if (!imagePath) return null;

    return (
        <View className="absolute inset-0" pointerEvents="none">
            <Snowfall
                count={effect.settings?.count ?? 50}
                duration={effect.settings?.duration ?? 20000}
                minSize={effect.settings?.minSize ?? 10}
                maxSize={effect.settings?.maxSize ?? 50}
                imageScale={effect.settings?.imageScale ?? 0.5}
                imagePath={imagePath}
            />
        </View>
    );
};

export default SeasonEffects;
