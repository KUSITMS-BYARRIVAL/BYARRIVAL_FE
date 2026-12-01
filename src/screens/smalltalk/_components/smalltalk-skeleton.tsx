import { View } from "react-native";

import { SmalltalkCardSkeleton } from "@/screens/_components/smalltalk-card-skeleton";

const CARD_COUNT = 3;

// 스몰토크 목록과 같은 간격으로 카드 자리를 그린다
export function SmalltalkSkeleton() {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="불러오는 중"
      className="gap-3.5 px-5"
    >
      {Array.from({ length: CARD_COUNT }, (_, i) => (
        <SmalltalkCardSkeleton key={i} />
      ))}
    </View>
  );
}
