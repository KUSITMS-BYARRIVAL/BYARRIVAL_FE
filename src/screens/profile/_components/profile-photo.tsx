import { useRef, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";

import { CameraIcon } from "@/assets/icons";
import { BottomSheet } from "@/components/bottom-sheet/bottom-sheet";
import { pickSquareImage } from "@/lib/pick-image";
import { useToastStore } from "@/stores/toast-store";
import type { ProfileImageFile } from "@/types/user/user.types";

import { ProfileAvatar } from "./profile-avatar";

type ProfilePhotoProps = {
  uri: string | null;
  onPick: (image: ProfileImageFile) => void;
  onReset: () => void;
  disabled?: boolean;
};

// Figma 프로필 수정하기: 사진 + 카메라 버튼. 저장은 화면의 [저장하기]가 한다
// [임시] 카메라 버튼 시트는 시안이 없어 '앨범에서 선택' / '기본 이미지로 변경'으로 둔다
export function ProfilePhoto({
  uri,
  onPick,
  onReset,
  disabled = false,
}: ProfilePhotoProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  // 앨범을 열 때는 시트를 페이드 없이 바로 닫는다
  const [isPicking, setIsPicking] = useState(false);
  const isPickPendingRef = useRef(false);
  const showToast = useToastStore((state) => state.showToast);

  const pick = async () => {
    try {
      const image = await pickSquareImage();
      if (image) onPick(image);
    } catch {
      showToast({ message: "사진을 불러오지 못했어요." });
    }
  };

  const startPick = () => {
    setIsPicking(true);
    setIsSheetOpen(false);
    // iOS는 닫히는 중인 시트 위에 사진 선택 화면을 띄우지 못해 다 닫힌 뒤(onDismiss, iOS만 호출) 연다
    if (Platform.OS === "ios") isPickPendingRef.current = true;
    else pick();
  };

  return (
    <>
      {/* 사진과 카메라 버튼 어디를 눌러도 시트를 연다 */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="프로필 사진 바꾸기"
        disabled={disabled}
        onPress={() => {
          setIsPicking(false);
          setIsSheetOpen(true);
        }}
      >
        <ProfileAvatar uri={uri} />
        <View className="absolute -right-2 bottom-0 size-8 items-center justify-center rounded-full bg-grey-50">
          <CameraIcon />
        </View>
      </Pressable>
      <BottomSheet
        visible={isSheetOpen}
        title="프로필 사진"
        onClose={() => setIsSheetOpen(false)}
        buttonLabel="취소"
        onButtonPress={() => setIsSheetOpen(false)}
        animationType={isPicking ? "none" : "slide"}
        onDismiss={() => {
          if (!isPickPendingRef.current) return;
          isPickPendingRef.current = false;
          pick();
        }}
      >
        <Pressable
          accessibilityRole="button"
          className="h-14 justify-center px-5"
          onPress={startPick}
        >
          <Text className="text-primary text-body1-m">앨범에서 선택</Text>
        </Pressable>
        {uri && (
          <Pressable
            accessibilityRole="button"
            className="h-14 justify-center px-5"
            onPress={() => {
              setIsSheetOpen(false);
              onReset();
            }}
          >
            <Text className="text-danger text-body1-m">기본 이미지로 변경</Text>
          </Pressable>
        )}
      </BottomSheet>
    </>
  );
}
