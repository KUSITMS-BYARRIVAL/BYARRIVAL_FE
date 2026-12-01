import { View } from "react-native";

import { Skeleton } from "@/components/skeleton/skeleton";
import { SmalltalkCardSkeleton } from "@/screens/_components/smalltalk-card-skeleton";
import type { ArchiveTab } from "@/screens/archive/_constants";

const CARD_COUNT = 3;
const CHIP_COUNT = 3;

type ArchiveSkeletonProps = {
  tab: ArchiveTab;
};

// ArchiveList와 같은 간격으로 개수 제목 · 카테고리 칩 · 탭별 카드 자리를 그린다
export function ArchiveSkeleton({ tab }: ArchiveSkeletonProps) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="불러오는 중"
      className="flex-1 gap-5 py-5"
    >
      <View className="gap-3.5 px-5">
        <Skeleton className="h-7 w-1/2" />
        <View className="flex-row gap-2">
          {Array.from({ length: CHIP_COUNT }, (_, i) => (
            <Skeleton key={i} className="h-8 w-16 rounded-full" />
          ))}
        </View>
      </View>
      <View className="gap-3.5 px-5">
        {Array.from({ length: CARD_COUNT }, (_, i) =>
          tab === "article" ? (
            <View key={i} className="gap-3 rounded bg-white p-5">
              <Skeleton className="h-7 w-[50px] rounded-full" />
              <View className="flex-row items-start gap-3">
                <View className="flex-1 gap-2">
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-2/3" />
                </View>
                <Skeleton className="size-[60px]" />
              </View>
              <Skeleton className="h-10" />
            </View>
          ) : (
            <SmalltalkCardSkeleton key={i} />
          ),
        )}
      </View>
    </View>
  );
}
