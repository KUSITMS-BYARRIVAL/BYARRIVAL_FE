import { Image } from "expo-image";

import { ProfileLargeIcon } from "@/assets/icons";

/** 프로필 사진 80px 원형. 없으면 기본 이미지 */
export function ProfileAvatar({ uri }: { uri: string | null }) {
  if (!uri) return <ProfileLargeIcon />;
  return (
    <Image
      source={uri}
      accessibilityIgnoresInvertColors
      // expo-image는 NativeWind className을 받지 않아 style로 지정 (기본 아이콘과 같은 80, rounded-full)
      style={{ width: 80, height: 80, borderRadius: 40 }}
      contentFit="cover"
    />
  );
}
