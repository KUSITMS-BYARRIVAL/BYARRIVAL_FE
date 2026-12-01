import {
  act,
  render,
  screen,
  userEvent,
  waitFor,
} from "@testing-library/react-native";
import { router } from "expo-router";

import { useDialogStore } from "@/stores/dialog-store";

import { ProfileEditScreen } from "../edit";

jest.mock("react-native-safe-area-context", () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
const mockPreventRemove = jest.fn();
jest.mock("expo-router", () => ({
  router: { back: jest.fn() },
  usePreventRemove: (enabled: boolean, callback: () => void) =>
    mockPreventRemove(enabled, callback),
}));
const ME = {
  userId: 1,
  nickname: "출근러",
  profileImageUrl: null,
};
jest.mock("@/hooks/queries/use-get-me", () => ({
  useGetMe: () => ({
    data: ME,
    isPending: false,
    isError: false,
    refetch: jest.fn(),
  }),
}));
const mockUpdateMe = jest.fn();
jest.mock("@/hooks/mutations/use-update-me", () => ({
  useUpdateMe: () => ({
    mutateAsync: mockUpdateMe,
    reset: jest.fn(),
    error: null,
  }),
}));
const mockChangeImage = jest.fn();
jest.mock("@/hooks/mutations/use-change-profile-image", () => ({
  useChangeProfileImage: () => ({ mutateAsync: mockChangeImage }),
}));
const mockPrefetch = jest.fn();
jest.mock("expo-image", () => ({
  Image: { prefetch: (url: string) => mockPrefetch(url) },
}));
jest.mock("@/hooks/mutations/use-delete-profile-image", () => ({
  useDeleteProfileImage: () => ({ mutateAsync: jest.fn() }),
}));
// 사진 고르기는 컴포넌트 테스트에서 따로 본다
const IMAGE = { uri: "file:///photo.jpg", mimeType: "image/jpeg" };
jest.mock("../_components/profile-photo", () => {
  const { Pressable, Text } = jest.requireActual("react-native");
  return {
    ProfilePhoto: ({ onPick }: { onPick: (image: unknown) => void }) => (
      <Pressable
        accessibilityRole="button"
        onPress={() =>
          onPick({ uri: "file:///photo.jpg", mimeType: "image/jpeg" })
        }
      >
        <Text>사진 고르기</Text>
      </Pressable>
    ),
  };
});

const saveButton = () => screen.getByRole("button", { name: "저장하기" });
const lastPreventRemove = () =>
  mockPreventRemove.mock.calls.at(-1) as [boolean, () => void];

beforeEach(() => {
  jest.clearAllMocks();
  mockUpdateMe.mockResolvedValue(ME);
  mockChangeImage.mockResolvedValue(ME);
  useDialogStore.setState({ options: null, isVisible: false });
});

describe("ProfileEditScreen", () => {
  it("현재 닉네임을 채워두고, 바뀐 게 없으면 저장할 수 없다", async () => {
    await render(<ProfileEditScreen />);
    expect(screen.getByLabelText("이름")).toHaveDisplayValue("출근러");
    expect(saveButton()).toBeDisabled();
  });

  it("닉네임 규칙에 맞지 않으면 안내 문구를 보여주고 저장할 수 없다", async () => {
    const user = userEvent.setup();
    await render(<ProfileEditScreen />);
    await user.clear(screen.getByLabelText("이름"));
    await user.type(screen.getByLabelText("이름"), "출근!");
    expect(
      screen.getByText("한글, 영문, 숫자만 쓸 수 있어요."),
    ).toBeOnTheScreen();
    expect(saveButton()).toBeDisabled();
  });

  it("닉네임만 바꾸면 닉네임만 저장하고 돌아간다", async () => {
    const user = userEvent.setup();
    await render(<ProfileEditScreen />);
    await user.clear(screen.getByLabelText("이름"));
    await user.type(screen.getByLabelText("이름"), "퇴근러");
    await user.press(saveButton());
    expect(mockUpdateMe).toHaveBeenCalledWith({ nickname: "퇴근러" });
    expect(mockChangeImage).not.toHaveBeenCalled();
    await waitFor(() => expect(router.back).toHaveBeenCalled());
  });

  it("저장하는 동안 버튼에 로딩을 보여주고 다시 누를 수 없다", async () => {
    mockChangeImage.mockReturnValue(new Promise(() => {}));
    const user = userEvent.setup();
    await render(<ProfileEditScreen />);
    await user.press(screen.getByRole("button", { name: "사진 고르기" }));
    await user.press(saveButton());
    expect(saveButton()).toBeBusy();
    await user.press(saveButton());
    expect(mockChangeImage).toHaveBeenCalledTimes(1);
  });

  it("새 사진을 미리 받아 둔 뒤에 돌아간다", async () => {
    let finishPrefetch = () => {};
    mockPrefetch.mockReturnValue(
      new Promise<boolean>((resolve) => {
        finishPrefetch = () => resolve(true);
      }),
    );
    mockChangeImage.mockResolvedValue({
      ...ME,
      profileImageUrl: "https://cdn.test/new.jpg",
    });
    const user = userEvent.setup();
    await render(<ProfileEditScreen />);
    await user.press(screen.getByRole("button", { name: "사진 고르기" }));
    await user.press(saveButton());
    expect(mockPrefetch).toHaveBeenCalledWith("https://cdn.test/new.jpg");
    expect(router.back).not.toHaveBeenCalled();
    await act(async () => finishPrefetch());
    await waitFor(() => expect(router.back).toHaveBeenCalled());
  });

  it("사진 저장이 실패하면 돌아가지 않고 화면에 남는다", async () => {
    mockChangeImage.mockRejectedValue(new Error("실패"));
    const user = userEvent.setup();
    await render(<ProfileEditScreen />);
    await user.press(screen.getByRole("button", { name: "사진 고르기" }));
    await user.press(saveButton());
    expect(mockChangeImage).toHaveBeenCalledWith(IMAGE);
    expect(router.back).not.toHaveBeenCalled();
    expect(saveButton()).toBeEnabled();
  });

  it("바뀐 내용이 있으면 나갈 때 확인하고, 나가기를 고르면 돌아간다", async () => {
    const user = userEvent.setup();
    await render(<ProfileEditScreen />);
    expect(lastPreventRemove()[0]).toBe(false);
    await user.press(screen.getByRole("button", { name: "사진 고르기" }));
    const [isPrevented, confirmLeave] = lastPreventRemove();
    expect(isPrevented).toBe(true);

    await act(async () => confirmLeave());
    const options = useDialogStore.getState().options;
    expect(options?.title).toBe("저장하지 않고 나갈까요?");
    await act(async () => options?.onConfirm());
    expect(router.back).toHaveBeenCalled();
  });
});
