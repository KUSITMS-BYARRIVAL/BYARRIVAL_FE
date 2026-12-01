import { useEffect, useState } from "react";
import { Animated, View } from "react-native";

import { cn } from "@/lib/cn";

const PULSE_MS = 800;
const DIM_OPACITY = 0.4;

type SkeletonProps = {
  /** 크기·모양 (예: "h-4 w-32", "size-10 rounded-full") */
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  const [opacity] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: DIM_OPACITY,
          duration: PULSE_MS,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: PULSE_MS,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    // 블록 하나하나는 읽지 않고, 화면 스켈레톤 루트의 '불러오는 중'만 읽힌다
    <Animated.View
      style={{ opacity }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View className={cn("rounded-sm bg-grey-200", className)} />
    </Animated.View>
  );
}
