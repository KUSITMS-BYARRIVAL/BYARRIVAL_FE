import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button/button";
import { Header } from "@/components/header/header";
import { TextField } from "@/components/text-field/text-field";
import type { UserMeResponse } from "@/types/user/user.types";
import {
  NICKNAME_MAX_LENGTH,
  validateNickname,
} from "@/utils/validate-nickname";

import { ProfilePhoto } from "./_components/profile-photo";
import { UserMeState } from "./_components/user-me-state";
import { useLeaveConfirm } from "./_hooks/use-leave-confirm";
import { type PhotoChange, useSaveProfile } from "./_hooks/use-save-profile";

// Figma 프로필 수정하기: 프로필 닉네임 옆 연필로 들어온다
export function ProfileEditScreen() {
  const { top } = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-default"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ paddingTop: top }}
    >
      <Header title="프로필 수정하기" onBack={() => router.back()} />
      <UserMeState>{(me) => <ProfileEditForm me={me} />}</UserMeState>
    </KeyboardAvoidingView>
  );
}

function ProfileEditForm({ me }: { me: UserMeResponse }) {
  const { bottom } = useSafeAreaInsets();
  const savedNickname = me.nickname ?? "";
  const [nickname, setNickname] = useState(savedNickname);
  // undefined = 그대로
  const [photo, setPhoto] = useState<PhotoChange | undefined>(undefined);
  const { save, isSaving, nicknameError, resetNicknameError } =
    useSaveProfile();

  const trimmed = nickname.trim();
  const isNicknameChanged = trimmed !== savedNickname;
  const isPhotoChanged = photo !== undefined;
  const isDirty = isNicknameChanged || isPhotoChanged;
  const errorMessage =
    (isNicknameChanged ? validateNickname(trimmed) : null) ?? nicknameError;
  const canSave = isDirty && !errorMessage;
  const leave = useLeaveConfirm(isDirty);

  // 성공한 항목은 '바뀌지 않음'으로 되돌리고, 실패한 항목만 화면에 남긴다
  const handleSave = async () => {
    const { isNicknameSaved, isPhotoSaved } = await save({
      nickname: isNicknameChanged ? trimmed : undefined,
      photo,
    });
    if (isNicknameChanged && isNicknameSaved) setNickname(trimmed);
    if (isPhotoChanged && isPhotoSaved) setPhoto(undefined);
    if (isNicknameSaved && isPhotoSaved) leave();
  };

  return (
    <>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-3.5 pt-5"
        keyboardShouldPersistTaps="handled"
      >
        <View className="items-center">
          <ProfilePhoto
            uri={
              photo === undefined ? me.profileImageUrl : (photo?.uri ?? null)
            }
            onPick={setPhoto}
            onReset={() => setPhoto(null)}
            disabled={isSaving}
          />
        </View>
        <View className="gap-2">
          <Text className="px-5 text-primary text-title3-sb">이름</Text>
          <TextField
            className="px-5"
            value={nickname}
            onChangeText={(text) => {
              setNickname(text);
              resetNicknameError();
            }}
            maxLength={NICKNAME_MAX_LENGTH}
            editable={!isSaving}
            placeholder="출근길"
            error={!!errorMessage}
            helperText={errorMessage ?? undefined}
            accessibilityLabel="이름"
            returnKeyType="done"
          />
        </View>
      </ScrollView>
      <View
        className="px-5 pt-2"
        style={{ paddingBottom: Math.max(bottom, 30) }}
      >
        <Button
          label="저장하기"
          size="l"
          color="neutral"
          disabled={!canSave}
          isLoading={isSaving}
          onPress={handleSave}
        />
      </View>
    </>
  );
}
