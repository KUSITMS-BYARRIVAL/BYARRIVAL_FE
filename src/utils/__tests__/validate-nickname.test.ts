import { validateNickname } from "../validate-nickname";

describe("validateNickname", () => {
  it("한글·영문·숫자 2자 이상이면 통과한다", () => {
    expect(validateNickname("출근러1")).toBeNull();
    expect(validateNickname("ab")).toBeNull();
  });

  it("조합 중인 자모는 허용한다", () => {
    expect(validateNickname("출ㄱ")).toBeNull();
  });

  it("공백·특수문자가 있으면 허용 문자 안내를 준다", () => {
    expect(validateNickname("출 근")).toBe("한글, 영문, 숫자만 쓸 수 있어요.");
    expect(validateNickname("출근!")).toBe("한글, 영문, 숫자만 쓸 수 있어요.");
  });

  it("2자 미만이면 길이 안내를 준다", () => {
    expect(validateNickname("a")).toBe("2자 이상 입력해주세요.");
  });
});
