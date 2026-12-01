import { View } from "react-native";

import { Skeleton } from "@/components/skeleton/skeleton";

const ROW_COUNT = 5;

// ButtonCard 안 RankingRow와 같은 간격으로 순위 원 · 제목 · 보고 있는 사람 수 자리를 그린다
export function TrendingSkeleton() {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="불러오는 중"
      className="overflow-hidden rounded bg-white"
    >
      {Array.from({ length: ROW_COUNT }, (_, i) => (
        <View key={i} className="gap-2 px-5 py-4">
          <View className="flex-row items-center gap-2">
            <Skeleton className="size-6 rounded-full" />
            {/* Skeleton의 className은 안쪽 블록에 붙어 flex-1이 먹지 않으므로 감싸서 늘린다 */}
            <View className="flex-1">
              <Skeleton className="h-5 w-full" />
            </View>
          </View>
          <Skeleton className="ml-8 h-4 w-1/2" />
        </View>
      ))}
    </View>
  );
}
