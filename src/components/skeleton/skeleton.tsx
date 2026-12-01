import { useEffect, useState } from "react";
import { Animated, View } from "react-native";

import { cn } from "@/lib/cn";

const PULSE_MS = 1000;
const DIM_OPACITY = 0.6;
// 빨리 끝나는 로딩에서 블록이 번쩍이지 않도록 잠깐 기다렸다가 서서히 나타난다
const APPEAR_DELAY_MS = 150;
const FADE_IN_MS = 300;

type SkeletonProps = {
  /** 크기·모양 (예: "h-4 w-32", "size-10 rounded-full") */
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.sequence([
      Animated.delay(APPEAR_DELAY_MS),
      Animated.timing(opacity, {
        toValue: 1,
        duration: FADE_IN_MS,
        useNativeDriver: true,
      }),
      Animated.loop(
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
        // 기본값이면 반복마다 생성값 0으로 돌아가 블록이 번쩍인다
        { iterations: -1, resetBeforeIteration: false },
      ),
    ]);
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
