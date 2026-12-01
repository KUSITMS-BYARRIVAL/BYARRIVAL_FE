import { render, screen } from "@testing-library/react-native";

import { ProfileAvatar } from "../profile-avatar";

// 그려진 결과(이미지 · 기본 아이콘)를 이름으로 구분하려고 호스트 컴포넌트로 바꾼다
jest.mock("expo-image", () => ({ Image: "ExpoImage" }));

// .svg는 Jest에서 'SvgMock' 호스트 컴포넌트로 바뀐다 (__mocks__/svg-mock.js)
const rendered = () =>
  screen.toJSON() as { type: string; props: Record<string, unknown> };

describe("ProfileAvatar", () => {
  it("uri가 있으면 그 주소를 이미지로 보여준다", async () => {
    await render(<ProfileAvatar uri="https://cdn.test/me.jpg" />);
    expect(rendered().type).toBe("ExpoImage");
    expect(rendered().props.source).toBe("https://cdn.test/me.jpg");
  });

  it("uri가 있으면 기본 아이콘은 보이지 않는다", async () => {
    await render(<ProfileAvatar uri="https://cdn.test/me.jpg" />);
    expect(rendered().type).not.toBe("SvgMock");
  });

  it("uri가 null이면 이미지 없이 기본 아이콘을 보여준다", async () => {
    await render(<ProfileAvatar uri={null} />);
    expect(rendered().type).toBe("SvgMock");
  });

  it("uri가 빈 문자열이면 기본 아이콘을 보여준다", async () => {
    await render(<ProfileAvatar uri="" />);
    expect(rendered().type).toBe("SvgMock");
  });
});
