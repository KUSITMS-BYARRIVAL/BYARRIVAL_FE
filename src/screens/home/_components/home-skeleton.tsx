import { View } from "react-native";

import { Skeleton } from "@/components/skeleton/skeleton";

const CHIP_COUNT = 3;

// 홈 ScrollView와 같은 간격으로 인사말 · 스트릭 카드 · 접속자 카드 · 탑승 버튼 · 인기 섹션 자리를 그린다
export function HomeSkeleton() {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="불러오는 중"
      className="flex-1 gap-9 p-5"
    >
      <View className="gap-3.5">
        <View className="gap-1.5">
          <Skeleton className="h-7 w-2/3" />
          <Skeleton className="h-5 w-1/2" />
        </View>
        <Skeleton className="h-[175px] rounded" />
        <Skeleton className="h-20 rounded" />
        <Skeleton className="h-14 rounded-md" />
      </View>
      <View className="gap-3.5">
        <Skeleton className="h-6 w-1/2" />
        <View className="flex-row gap-2">
          {Array.from({ length: CHIP_COUNT }, (_, i) => (
            <Skeleton key={i} className="h-8 w-16 rounded-full" />
          ))}
        </View>
        <Skeleton className="h-40 rounded" />
      </View>
    </View>
  );
}
