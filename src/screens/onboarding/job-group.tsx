import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button/button";
import { Header } from "@/components/header/header";
import { ProgressStepper } from "@/components/progress-stepper/progress-stepper";
import { useUpdateOnboarding } from "@/hooks/mutations/use-update-onboarding";
import { cn } from "@/lib/cn";
import { SelectionTile } from "@/screens/_components/selection-tile";
import { JOB_GROUPS } from "@/screens/_constants";
import { type UserType, useOnboardingStore } from "@/stores/onboarding-store";
import { toJobGroupCode } from "@/types/user/user.mappers";

import { ONBOARDING_STEPS, PRIVACY_NOTE } from "./_constants";

// 화면설계서 ONB-09 T1~T3: 학생만 희망 직무로 묻는다
// 학생 설명은 설계서 T2의 긴 문구 대신 Figma(UT_Onboarding_Step6_직군)대로 직장인과 같은 문구를 쓴다
const DESCRIPTION = "직군에 맞는 뉴스와 출근길 콘텐츠를 추천해 드려요.";
const TITLE: Record<UserType, string> = {
  worker: "어떤 일을 하고 계신가요?",
  student: "어떤 직무를 희망하시나요?",
  other: "어떤 일을 하고 계신가요?",
};

// 화면설계서 ONB-09 직군 선택
export function JobGroupScreen() {
  const { top, bottom } = useSafeAreaInsets();
  const userType = useOnboardingStore((state) => state.userType);
  const jobGroup = useOnboardingStore((state) => state.jobGroup);
  const setJobGroup = useOnboardingStore((state) => state.setJobGroup);
  const { mutate, isPending } = useUpdateOnboarding();

  return (
    <View className="flex-1 bg-default" style={{ paddingTop: top }}>
      {/* 화면설계서: 뒤로 → ONB-08 */}
      <Header onBack={() => router.back()} />
      <ScrollView
        alwaysBounceVertical={false}
        className="flex-1"
        contentContainerClassName="gap-3.5 pt-3.5 pb-3"
      >
        <ProgressStepper
          total={ONBOARDING_STEPS}
          current={6}
          showVehicle
          className="mx-5"
        />
        <View className="gap-3.5 px-5">
          <View className="gap-1.5">
            <Text
              accessibilityRole="header"
              className="text-primary text-title1-sb"
            >
              {TITLE[userType ?? "worker"]}
            </Text>
            <Text className="text-tertiary text-body2-m">{DESCRIPTION}</Text>
          </View>
          <Text className="text-tertiary text-caption1-r">{PRIVACY_NOTE}</Text>
        </View>
        <View className="gap-2 px-5">
          {/* 화면설계서 ONB-09 3: 미선택 안내 / 선택 시 초록 "1개 선택됨" */}
          <Text
            accessibilityLiveRegion="polite"
            className={cn(
              "text-body2-m",
              jobGroup ? "text-brand" : "text-tertiary",
            )}
          >
            {jobGroup ? "1개 선택됨" : "직군을 하나 골라 주세요."}
          </Text>
          {/* 단일 선택: 다른 직군을 누르면 선택이 바뀐다 */}
          <View
            accessibilityRole="radiogroup"
            className="flex-row flex-wrap justify-between gap-y-2"
          >
            {JOB_GROUPS.map(({ value, title, example, Icon, SelectedIcon }) => {
              const isSelected = jobGroup === value;
              const TileIcon = isSelected ? SelectedIcon : Icon;
              return (
                <SelectionTile
                  key={value}
                  accessibilityRole="radio"
                  size="s"
                  icon={<TileIcon />}
                  title={title}
                  subtitle={example}
                  isSelected={isSelected}
                  className="w-[32%]"
                  onPress={() => setJobGroup(value)}
                />
              );
            })}
          </View>
        </View>
      </ScrollView>
      <View
        className="px-5 pt-2"
        style={{ paddingBottom: Math.max(bottom, 30) }}
      >
        <Button
          label="다음으로"
          size="l"
          color="neutral"
          disabled={!jobGroup || isPending}
          onPress={() =>
            jobGroup &&
            mutate(
              { jobGroups: [toJobGroupCode(jobGroup)] },
              { onSuccess: () => router.push("/region") },
            )
          }
        />
      </View>
    </View>
  );
}
