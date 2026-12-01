import { View } from "react-native";

import { Skeleton } from "@/components/skeleton/skeleton";

const ROW_COUNT = 3;

// Notification 행과 같은 간격으로 아이콘 · 제목 · 본문 · 시간 자리를 그린다
export function NotificationsSkeleton() {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="불러오는 중"
      className="pt-5"
    >
      {Array.from({ length: ROW_COUNT }, (_, i) => (
        <View key={i} className="flex-row items-start gap-4 px-5 py-4">
          <Skeleton className="size-[38px] rounded-full" />
          <View className="flex-1 gap-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3 w-1/4" />
          </View>
        </View>
      ))}
    </View>
  );
}
