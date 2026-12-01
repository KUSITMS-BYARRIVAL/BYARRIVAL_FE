import { Image } from "expo-image";
import { useState } from "react";

import { useChangeProfileImage } from "@/hooks/mutations/use-change-profile-image";
import { useDeleteProfileImage } from "@/hooks/mutations/use-delete-profile-image";
import { useUpdateMe } from "@/hooks/mutations/use-update-me";
import { useToastStore } from "@/stores/toast-store";
import type { ApiError } from "@/types/api";
import type { ProfileImageFile } from "@/types/user/user.types";
import { NICKNAME_ERROR_CODE } from "@/utils/validate-nickname";

/** 새 사진 또는 null(기본 이미지로) */
export type PhotoChange = ProfileImageFile | null;

/** 넘긴(바뀐) 항목만 저장한다 */
type ProfileChanges = { nickname?: string; photo?: PhotoChange };

export function useSaveProfile() {
  const [isSaving, setIsSaving] = useState(false);
  // 닉네임 검사 오류만 입력창 아래에 보여주고, 그 외(네트워크·서버 오류)는 토스트로 알린다
  const updateMe = useUpdateMe({ meta: { skipToast: true } });
  const changeImage = useChangeProfileImage();
  const deleteImage = useDeleteProfileImage();
  const showToast = useToastStore((state) => state.showToast);

  const nicknameError =
    updateMe.error?.code === NICKNAME_ERROR_CODE
      ? updateMe.error.message
      : null;

  // 응답이 각각 내 정보 전체라 동시에 보내면 캐시가 서로를 덮어써 차례로 보낸다
  // 성공한 항목은 캐시에 반영되고, 실패해도 나머지 항목은 계속 저장한다
  const save = async ({ nickname, photo }: ProfileChanges) => {
    setIsSaving(true);
    let isNicknameSaved = nickname === undefined;
    let isPhotoSaved = photo === undefined;
    if (nickname !== undefined) {
      try {
        await updateMe.mutateAsync({ nickname });
        isNicknameSaved = true;
      } catch (error) {
        const { code, message } = error as ApiError;
        if (code !== NICKNAME_ERROR_CODE) showToast({ message });
      }
    }
    if (photo !== undefined) {
      try {
        const me = await (photo
          ? changeImage.mutateAsync(photo)
          : deleteImage.mutateAsync());
        isPhotoSaved = true;
        // 새 사진을 미리 받아 둬야 돌아간 화면에 이전 사진이 잠깐 보이지 않는다 (실패해도 저장은 끝났으니 넘어간다)
        if (me.profileImageUrl) await Image.prefetch(me.profileImageUrl);
      } catch {
        // 실패는 전역 토스트가 알린다
      }
    }
    setIsSaving(false);
    return { isNicknameSaved, isPhotoSaved };
  };

  return {
    save,
    isSaving,
    nicknameError,
    resetNicknameError: updateMe.reset,
  };
}
