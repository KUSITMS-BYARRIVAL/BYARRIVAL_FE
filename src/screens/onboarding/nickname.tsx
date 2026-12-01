import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef } from "react";
import {
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button/button";
import { Header } from "@/components/header/header";
import { ProgressStepper } from "@/components/progress-stepper/progress-stepper";
import { TextField } from "@/components/text-field/text-field";
import { useLogout } from "@/hooks/mutations/use-logout";
import { useUpdateOnboarding } from "@/hooks/mutations/use-update-onboarding";
import { useGetCategories } from "@/hooks/queries/use-get-categories";
import { useGetOnboarding } from "@/hooks/queries/use-get-onboarding";
import { toInterests } from "@/screens/_helpers";
import { NicknamePreviewCard } from "@/screens/onboarding/_components/nickname-preview-card";
import { useDialogStore } from "@/stores/dialog-store";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useToastStore } from "@/stores/toast-store";
import {
  NICKNAME_ERROR_CODE,
  NICKNAME_MAX_LENGTH,
  validateNickname,
} from "@/utils/validate-nickname";

import { DEFAULT_NICKNAME, ONBOARDING_STEPS } from "./_constants";
import { toOnboardingDraft } from "./_helpers";

// 중간에 이탈했다 돌아오면 서버에 저장된 값으로 초안을 1번 채운다 (첫 화면에서만)
// 관심 분야만 카테고리 목록이 필요해, 목록 조회가 실패해도 나머지 값은 복원되도록 따로 채운다
function useResumeOnboarding() {
  const { data: onboarding } = useGetOnboarding();
  const { data: categories } = useGetCategories();
  const hydrate = useOnboardingStore((state) => state.hydrate);
  const isHydrated = useRef(false);
  const isInterestsHydrated = useRef(false);

  useEffect(() => {
    if (isHydrated.current || !onboarding) return;
    isHydrated.current = true;
    const { nickname, ...rest } = toOnboardingDraft(onboarding);
    // 응답이 오기 전에 입력하기 시작했다면 그 닉네임을 덮어쓰지 않는다
    const isTyping = useOnboardingStore.getState().nickname.length > 0;
    hydrate(isTyping || !nickname ? rest : { ...rest, nickname });
  }, [onboarding, hydrate]);

  useEffect(() => {
    if (isInterestsHydrated.current || !onboarding || !categories) return;
    isInterestsHydrated.current = true;
    const interests = toInterests(onboarding.categoryIds, categories);
    if (interests.length > 0) hydrate({ interests });
  }, [onboarding, categories, hydrate]);
}

export function NicknameScreen() {
  const { top, bottom } = useSafeAreaInsets();
  // 입력하는 대로 스토어에 저장해, 다음으로를 누르기 전에 화면을 떠났다 와도 초안이 남는다
  const nickname = useOnboardingStore((state) => state.nickname);
  const setNickname = useOnboardingStore((state) => state.setNickname);
  // 온보딩 소요 시간(onboarding_complete)의 시작. 약관을 거쳐 왔으면 약관 진입 시각이 유지된다
  const markStarted = useOnboardingStore((state) => state.markStarted);
  useEffect(() => markStarted(), [markStarted]);
  useResumeOnboarding();
  const showToast = useToastStore((state) => state.showToast);
  // 닉네임 검사 오류만 입력창 아래에 보여주고, 그 외(네트워크·서버 오류)는 토스트로 알린다
  const { mutate, isPending, error, reset } = useUpdateOnboarding({
    meta: { skipToast: true },
  });
  const fieldError = error?.code === NICKNAME_ERROR_CODE ? error.message : null;
  const trimmed = nickname.trim();
  const errorMessage =
    (trimmed ? validateNickname(trimmed) : null) ?? fieldError;
  // 공백만 입력한 경우도 통과시키지 않는다
  const isValid = trimmed.length > 0 && !errorMessage;
  // 온보딩 첫 화면이라 뒤로가면 로그아웃한다. 세션이 지워지면 가드가 로그인으로 보낸다
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const openDialog = useDialogStore((state) => state.openDialog);
  const goBack = useCallback(() => {
    if (isLoggingOut) return;
    openDialog({
      title: "로그인 화면으로 돌아갈까요?",
      description: "지금까지 입력한 내용은 저장되지 않아요.",
      confirmLabel: "돌아가기",
      onConfirm: () => logout(),
      cancelLabel: "취소",
      // onCancel이 없으면 취소 버튼이 안 나오고 Android 뒤로가기가 확인으로 동작한다
      onCancel: () => {},
    });
  }, [isLoggingOut, logout, openDialog]);
  // 스택 맨 아래라 Android 뒤로가기를 막지 않으면 앱이 종료된다
  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          goBack();
          return true;
        },
      );
      return () => subscription.remove();
    }, [goBack]),
  );

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-default"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ paddingTop: top }}
    >
      <Header onBack={goBack} />
      <ScrollView
        alwaysBounceVertical={false}
        className="flex-1"
        contentContainerClassName="gap-5 pt-3.5"
        keyboardShouldPersistTaps="handled"
      >
        <ProgressStepper
          total={ONBOARDING_STEPS}
          current={1}
          showVehicle
          className="mx-5"
        />
        <View className="gap-9">
          <View className="gap-1.5 px-5">
            <Text
              accessibilityRole="header"
              className="text-primary text-title1-sb"
            >
              어떻게 불러드릴까요?
            </Text>
            <Text className="text-tertiary text-body2-m">
              {
                "더 친근한 서비스 경험을 위해 닉네임을 정해주세요.\n언제든지 변경할 수 있어요."
              }
            </Text>
          </View>
          <View className="px-5">
            <NicknamePreviewCard nickname={trimmed || DEFAULT_NICKNAME} />
            <TextField
              className="py-5"
              value={nickname}
              onChangeText={(text) => {
                setNickname(text);
                reset();
              }}
              maxLength={NICKNAME_MAX_LENGTH}
              placeholder="닉네임을 입력하세요."
              error={!!errorMessage}
              helperText={errorMessage ?? "예시: 출근러, 김철수, 아침형인간"}
              accessibilityLabel="닉네임"
              returnKeyType="done"
            />
          </View>
        </View>
      </ScrollView>
      <View
        className="px-5 pt-2"
        style={{ paddingBottom: Math.max(bottom, 30) }}
      >
        {/* Figma 온보딩 다음 버튼은 neutral(검정), 비활성이면 회색·흰 글자 */}
        <Button
          label="다음으로"
          size="l"
          color="neutral"
          disabled={!isValid || isPending}
          onPress={() => {
            setNickname(trimmed);
            mutate(
              { nickname: trimmed },
              {
                onSuccess: () => router.push("/user-type"),
                onError: ({ code, message }) => {
                  if (code !== NICKNAME_ERROR_CODE) showToast({ message });
                },
              },
            );
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
