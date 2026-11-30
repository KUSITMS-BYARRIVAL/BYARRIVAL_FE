import * as SplashScreen from "expo-splash-screen";
import LottieView from "lottie-react-native";
import { useEffect, useState } from "react";
import { Animated } from "react-native";

import { cn } from "@/lib/cn";

const FADE_OUT_MS = 350;
// 재생(1.9초)보다 길게. 앱이 준비됐는데 완료 콜백이 끝내 오지 않아도 앱을 가리지 않게 한다
const MAX_WAIT_MS = 3000;

type SplashOverlayProps = {
  isAppReady: boolean;
  onFinish: () => void;
};

/** 기본 스플래시(배경색만) 위에 같은 배경으로 덮고 Lottie를 재생한 뒤 서서히 사라진다 */
export function SplashOverlay({ isAppReady, onFinish }: SplashOverlayProps) {
  const [opacity] = useState(() => new Animated.Value(1));
  const [isAnimationDone, setIsAnimationDone] = useState(false);
  const isFadingOut = isAnimationDone && isAppReady;

  useEffect(() => {
    if (!isFadingOut) return;
    // 페이드 도중 리렌더로 다시 시작되면 앞 애니메이션은 finished=false로 끝난다. 그때 사라지지 않게 거른다
    Animated.timing(opacity, {
      toValue: 0,
      duration: FADE_OUT_MS,
      useNativeDriver: true,
    }).start(({ finished }) => finished && onFinish());
  }, [isFadingOut, opacity, onFinish]);

  useEffect(() => {
    if (!isAppReady) return;
    const timer = setTimeout(() => setIsAnimationDone(true), MAX_WAIT_MS);
    return () => clearTimeout(timer);
  }, [isAppReady]);

  const handleAnimationDone = () => setIsAnimationDone(true);

  return (
    <Animated.View
      testID="splash-overlay"
      // 덮는 화면이 그려진 뒤에 기본 스플래시를 내려야 사이에 앱 화면이 비치지 않는다
      onLayout={() => SplashScreen.hide()}
      className={cn(
        "absolute inset-0 items-center justify-center bg-green-500",
        isFadingOut && "pointer-events-none",
      )}
      style={{ opacity }}
    >
      <LottieView
        testID="splash-lottie"
        source={require("@/assets/lottie/splash_logo.json")}
        autoPlay
        loop={false}
        // iOS는 재생이 도중에 끊겨도 isCancelled=true로 부른다. 글자가 다 쓰이기 전에 사라지지 않게 끝까지 재생됐을 때만 본다
        onAnimationFinish={(isCancelled) => {
          if (!isCancelled) handleAnimationDone();
        }}
        // 재생에 실패해도 덮는 화면이 남아 앱을 가리지 않게 끝난 것으로 본다
        onAnimationFailure={handleAnimationDone}
        // splash_logo.json 원본 비율(520×366). shortcut: 너비 260은 임시값, 디자인 수치가 나오면 맞춘다
        style={{ width: 260, aspectRatio: 520 / 366 }}
      />
    </Animated.View>
  );
}
