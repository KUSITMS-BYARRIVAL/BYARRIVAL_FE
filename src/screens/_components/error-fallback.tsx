import type { PostHogErrorBoundaryFallbackProps } from "posthog-react-native";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ConditionFaceRainIllustration } from "@/assets/illustrations";
import { Button } from "@/components/button/button";
import { ERROR_FALLBACK } from "@/screens/_constants";

export function ErrorFallback({
  resetError,
}: Pick<PostHogErrorBoundaryFallbackProps, "resetError">) {
  const { top, bottom } = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-grey-100" style={{ paddingTop: top }}>
      <View className="flex-1 items-center justify-center gap-5 px-5">
        <ConditionFaceRainIllustration />
        <View className="items-center gap-1.5">
          <Text className="text-strong text-heading1-b">
            {ERROR_FALLBACK.title}
          </Text>
          <Text className="text-secondary text-body1-m">
            {ERROR_FALLBACK.description}
          </Text>
        </View>
      </View>
      {/* 하단 버튼 여백은 탑승 준비 화면(ride/condition.tsx)과 같은 기준 */}
      <View className="px-5" style={{ paddingBottom: Math.max(bottom, 30) }}>
        <Button
          label={ERROR_FALLBACK.retryLabel}
          size="l"
          onPress={resetError}
        />
      </View>
    </View>
  );
}
