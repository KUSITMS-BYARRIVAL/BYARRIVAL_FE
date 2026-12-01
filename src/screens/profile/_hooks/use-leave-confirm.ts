import { router, usePreventRemove } from "expo-router";
import { useEffect, useState } from "react";

import { useDialogStore } from "@/stores/dialog-store";

/**
 * 바뀐 내용이 있으면 화면을 떠나기 전에 확인 다이얼로그를 띄운다.
 * 저장을 마친 뒤 막지 않고 나가려면 반환한 leave()를 부른다
 */
export function useLeaveConfirm(isDirty: boolean) {
  const [isLeaving, setIsLeaving] = useState(false);
  const openDialog = useDialogStore((state) => state.openDialog);

  // 헤더 뒤로가기 다이얼로그를 거친다
  // [임시] 다이얼로그 문구는 시안이 없어 임의로 정했다
  usePreventRemove(isDirty && !isLeaving, () =>
    openDialog({
      title: "저장하지 않고 나갈까요?",
      description: "수정한 내용은 저장되지 않아요.",
      confirmLabel: "나가기",
      onConfirm: () => setIsLeaving(true),
      cancelLabel: "취소",
      onCancel: () => {},
    }),
  );
  // 막기가 풀린 다음 렌더에서 이동해야 이동 자체가 막히지 않는다
  useEffect(() => {
    if (isLeaving) router.back();
  }, [isLeaving]);

  return () => setIsLeaving(true);
}
