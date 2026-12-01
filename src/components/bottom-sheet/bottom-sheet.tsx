import { type ReactNode, useEffect, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button/button";

const ANIMATION_MS = 250;

type BottomSheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  buttonLabel: string;
  onButtonPress: () => void;
  /** 열고 닫을 때 애니메이션 (딤은 페이드, 시트는 아래에서 올라옴). 닫기 직전에 'none'으로 바꾸면 바로 사라진다 (기본 'slide') */
  animationType?: "slide" | "none";
  /** 닫힘이 끝났을 때 (iOS만 호출) — 시트가 닫힌 뒤 사진 선택 화면 등 다른 네이티브 화면을 띄울 때 쓴다 */
  onDismiss?: () => void;
  /** OptionList · TimePicker 등 본문 */
  children: ReactNode;
};

export function BottomSheet({
  visible,
  title,
  onClose,
  buttonLabel,
  onButtonPress,
  animationType = "slide",
  onDismiss,
  children,
}: BottomSheetProps) {
  const { bottom } = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  // 0 = 닫힘, 1 = 열림. 닫힘 애니메이션이 끝날 때까지 Modal을 띄워 둔다
  const [progress] = useState(() => new Animated.Value(0));
  const [isMounted, setIsMounted] = useState(visible);
  // 'none'으로 닫을 때는 애니메이션 없이 바로 내린다
  const shouldMount = visible || (animationType !== "none" && isMounted);
  if (shouldMount !== isMounted) setIsMounted(shouldMount);

  useEffect(() => {
    if (animationType === "none") {
      progress.setValue(visible ? 1 : 0);
      return;
    }
    const animation = Animated.timing(progress, {
      toValue: visible ? 1 : 0,
      duration: ANIMATION_MS,
      useNativeDriver: true,
    });
    animation.start(({ finished }) => {
      if (finished && !visible) setIsMounted(false);
    });
    return () => animation.stop();
  }, [visible, animationType, progress]);

  // TODO: 손잡이 드래그로 닫기는 후속 작업
  return (
    <Modal
      transparent
      // 딤과 시트를 따로 움직이려고 Modal 자체 애니메이션은 끈다 (slide는 딤까지 같이 올라온다)
      animationType="none"
      visible={isMounted}
      onRequestClose={onClose}
      onDismiss={onDismiss}
    >
      {/* 닫히는 애니메이션 동안에는 버튼·딤이 다시 눌리지 않게 막는다 */}
      <View
        className="flex-1 justify-end"
        pointerEvents={visible ? "auto" : "none"}
      >
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: progress }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="배경 닫기"
            className="absolute inset-0 bg-dim"
            onPress={onClose}
          />
        </Animated.View>
        <Animated.View
          style={{
            maxHeight: "90%",
            transform: [
              {
                translateY: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [height, 0],
                }),
              },
            ],
          }}
        >
          {/* 스크린리더는 딤에 닿지 않으므로 iOS 이스케이프 제스처와 손잡이 닫기 버튼으로 닫는다 */}
          <View
            accessibilityViewIsModal
            onAccessibilityEscape={onClose}
            className="shrink rounded-t-xl bg-white"
            style={{ paddingBottom: bottom }}
          >
            {/* 손잡이 #D9D9D9는 토큰에 없어 가장 가까운 grey-300을 쓴다. 모양은 그대로 두고 눌러서 닫을 수 있게 한다 */}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="닫기"
              hitSlop={8}
              className="items-center pt-4"
              onPress={onClose}
            >
              <View className="h-1 w-10 rounded-[2px] bg-grey-300" />
            </Pressable>
            {/* Figma 제목 #111은 토큰에 없어 text-strong(#1B1B1B)을 쓴다 */}
            <Text
              accessibilityRole="header"
              className="px-5 pb-3 pt-5 text-strong text-title1-sb"
            >
              {title}
            </Text>
            {/* 본문이 길면 제목·버튼은 고정하고 본문만 스크롤한다 */}
            <ScrollView
              className="shrink"
              // Android에서 본문 안의 세로 스크롤(TimePicker 휠 등)에 드래그를 넘겨줄 수 있도록 켠다
              nestedScrollEnabled
              bounces={false}
              showsVerticalScrollIndicator={false}
            >
              {children}
            </ScrollView>
            <View className="items-center px-5 pb-5 pt-5">
              <Button
                label={buttonLabel}
                color="neutral"
                className="w-[273px]"
                onPress={onButtonPress}
              />
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
