import { View } from "react-native";

import { Skeleton } from "@/components/skeleton/skeleton";

// EditorPickSmalltalkCard와 같은 간격으로 배지 · 오늘의 뉴스 줄 · 질문 말풍선 자리를 그린다
export function SmalltalkCardSkeleton() {
  return (
    <View className="gap-2 rounded bg-white p-5">
      <Skeleton className="h-7 w-[50px] rounded-full" />
      <Skeleton className="h-10 rounded-xl" />
      <Skeleton className="h-14 rounded-xl rounded-tl-none" />
    </View>
  );
}
