// 닉네임 규칙: 화면설계서 ONB-04 · 서버 검사 실패 코드는 API 명세 USER-14

/** 서버 닉네임 검사 실패 코드 */
export const NICKNAME_ERROR_CODE = "INVALID_NICKNAME";
export const NICKNAME_MAX_LENGTH = 10;
const NICKNAME_MIN_LENGTH = 2;
// 한글(조합 중인 자모 포함)·영문·숫자만 허용
const NICKNAME_PATTERN = /^[가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]*$/;

/** 통과하면 null, 아니면 안내 문구 */
export function validateNickname(nickname: string): string | null {
  if (!NICKNAME_PATTERN.test(nickname))
    return "한글, 영문, 숫자만 쓸 수 있어요.";
  if (nickname.length < NICKNAME_MIN_LENGTH) return "2자 이상 입력해주세요.";
  return null;
}
