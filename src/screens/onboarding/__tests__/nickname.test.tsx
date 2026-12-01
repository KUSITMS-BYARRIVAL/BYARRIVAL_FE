import { render, screen, userEvent } from "@testing-library/react-native";
import { router, useFocusEffect } from "expo-router";
import { BackHandler } from "react-native";

import { useDialogStore } from "@/stores/dialog-store";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useToastStore } from "@/stores/toast-store";

import { NicknameScreen } from "../nickname";

jest.mock("react-native-safe-area-context", () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
  useFocusEffect: jest.fn(),
}));
const mockLogout = jest.fn();
jest.mock("@/hooks/mutations/use-logout", () => ({
  useLogout: () => ({ mutate: mockLogout, isPending: false }),
}));

let mockUpdateError: { code: string; message: string } | null = null;
const mockUpdate = jest.fn(
  (
    _body: unknown,
    options?: {
      onSuccess?: () => void;
      onError?: (error: { code: string; message: string }) => void;
    },
  ) =>
    mockUpdateError
      ? options?.onError?.(mockUpdateError)
      : options?.onSuccess?.(),
);
let mockError: { code: string; message: string } | null = null;
jest.mock("@/hooks/mutations/use-update-onboarding", () => ({
  useUpdateOnboarding: () => ({
    mutate: mockUpdate,
    isPending: false,
    error: mockError,
    reset: jest.fn(),
  }),
}));
let mockSaved: unknown = undefined;
jest.mock("@/hooks/queries/use-get-onboarding", () => ({
  useGetOnboarding: () => ({ data: mockSaved }),
}));
let mockCategories: unknown = [{ id: 6, name: "IT·기술" }];
jest.mock("@/hooks/queries/use-get-categories", () => ({
  useGetCategories: () => ({ data: mockCategories }),
}));

const SAVED = {
  nickname: "출근요정",
  travelType: "STUDENT",
  commuteStartTime: "07:30",
  defaultCommuteMinutes: 45,
  categoryIds: [6],
  jobGroups: ["HR_ADMIN_LEGAL"],
  region: null,
  onboardingCompleted: false,
};

beforeEach(() => {
  jest.clearAllMocks();
  mockError = null;
  mockUpdateError = null;
  mockSaved = undefined;
  mockCategories = [{ id: 6, name: "IT·기술" }];
  useOnboardingStore.setState({
    nickname: "",
    userType: null,
    interests: [],
  });
  useToastStore.getState().hideToast();
});

const nextButton = () => screen.getByRole("button", { name: "다음으로" });

async function typeNickname(text: string) {
  const user = userEvent.setup();
  await render(<NicknameScreen />);
  await user.type(screen.getByLabelText("닉네임"), text);
}

describe("NicknameScreen", () => {
  it("입력 전에는 기본 닉네임으로 미리보고 다음 버튼이 비활성이다", async () => {
    await render(<NicknameScreen />);
    expect(screen.getByText("출근러님,")).toBeOnTheScreen();
    expect(nextButton()).toBeDisabled();
  });

  it("뒤로가기를 누르면 확인 다이얼로그를 띄우고, 확인하면 로그아웃한다", async () => {
    const user = userEvent.setup();
    await render(<NicknameScreen />);
    await user.press(screen.getByLabelText("뒤로가기"));

    const { options } = useDialogStore.getState();
    expect(options?.title).toBe("로그인 화면으로 돌아갈까요?");
    expect(mockLogout).not.toHaveBeenCalled();

    options?.onConfirm();
    expect(mockLogout).toHaveBeenCalledTimes(1);
  });

  it("Android 뒤로가기를 누르면 앱을 닫지 않고 확인 다이얼로그를 띄운다", async () => {
    useDialogStore.setState({ options: null, isVisible: false });
    jest.mocked(useFocusEffect).mockImplementationOnce((effect) => effect());
    const addListener = jest.spyOn(BackHandler, "addEventListener");
    await render(<NicknameScreen />);

    const onBackPress = addListener.mock.calls[0][1];
    expect(onBackPress({ type: "hardwareBackPress", timeStamp: 0 })).toBe(true);
    expect(useDialogStore.getState().options?.title).toBe(
      "로그인 화면으로 돌아갈까요?",
    );
    expect(mockLogout).not.toHaveBeenCalled();
    addListener.mockRestore();
  });

  it("입력한 닉네임을 미리보기에 바로 반영하고 다음 버튼을 활성화한다", async () => {
    await typeNickname("아침형");
    expect(screen.getByText("아침형님,")).toBeOnTheScreen();
    expect(nextButton()).toBeEnabled();
  });

  it("1자면 2자 이상 입력하라고 안내한다", async () => {
    await typeNickname("김");
    expect(screen.getByText("2자 이상 입력해주세요.")).toBeOnTheScreen();
    expect(nextButton()).toBeDisabled();
  });

  it("특수문자가 있으면 한글·영문·숫자만 쓸 수 있다고 안내한다", async () => {
    await typeNickname("출근러!");
    expect(
      screen.getByText("한글, 영문, 숫자만 쓸 수 있어요."),
    ).toBeOnTheScreen();
    expect(nextButton()).toBeDisabled();
  });

  it("공백만 입력하면 다음으로 넘어갈 수 없다", async () => {
    await typeNickname("   ");
    expect(nextButton()).toBeDisabled();
  });

  it("다음을 누르면 닉네임을 저장하고 유형 선택으로 넘어간다", async () => {
    const user = userEvent.setup();
    await render(<NicknameScreen />);
    await user.type(screen.getByLabelText("닉네임"), " 아침형 ");
    await user.press(nextButton());
    expect(useOnboardingStore.getState().nickname).toBe("아침형");
    expect(mockUpdate).toHaveBeenLastCalledWith(
      { nickname: "아침형" },
      expect.anything(),
    );
    expect(router.push).toHaveBeenCalledWith("/user-type");
  });

  it("서버가 닉네임을 거절하면 그 문구를 입력창 아래에 보여주고 다음을 막는다", async () => {
    mockError = {
      code: "INVALID_NICKNAME",
      message: "닉네임 형식이 올바르지 않습니다.",
    };
    useOnboardingStore.setState({ nickname: "아침형" });
    await render(<NicknameScreen />);
    expect(
      screen.getByText("닉네임 형식이 올바르지 않습니다."),
    ).toBeOnTheScreen();
    expect(nextButton()).toBeDisabled();
  });

  it("닉네임 검사 오류가 아닌 저장 실패는 입력창이 아니라 토스트로 알린다", async () => {
    mockUpdateError = { code: "INTERNAL_SERVER_ERROR", message: "서버 오류" };
    const user = userEvent.setup();
    useOnboardingStore.setState({ nickname: "아침형" });
    await render(<NicknameScreen />);
    await user.press(nextButton());
    expect(useToastStore.getState().toast?.message).toBe("서버 오류");
    expect(router.push).not.toHaveBeenCalled();
  });

  it("카테고리 목록을 받지 못해도 관심 분야 외의 저장값은 이어서 채운다", async () => {
    mockSaved = SAVED;
    mockCategories = undefined;
    await render(<NicknameScreen />);
    expect(screen.getByDisplayValue("출근요정")).toBeOnTheScreen();
    expect(useOnboardingStore.getState()).toMatchObject({
      userType: "student",
      interests: [],
    });
  });

  it("서버 응답 전에 입력하기 시작한 닉네임은 덮어쓰지 않는다", async () => {
    mockSaved = SAVED;
    useOnboardingStore.setState({ nickname: "새닉네임" });
    await render(<NicknameScreen />);
    expect(screen.getByDisplayValue("새닉네임")).toBeOnTheScreen();
    expect(useOnboardingStore.getState().userType).toBe("student");
  });

  it("서버에 저장된 온보딩 값이 있으면 이어서 진행하도록 초안을 채운다", async () => {
    mockSaved = SAVED;
    await render(<NicknameScreen />);
    expect(screen.getByDisplayValue("출근요정")).toBeOnTheScreen();
    expect(useOnboardingStore.getState()).toMatchObject({
      userType: "student",
      departureTime: { hour: 7, minute: 30 },
      travelMinutes: 45,
      interests: ["tech"],
      jobGroup: "hr_legal",
    });
  });

  it("다음을 누르기 전에 화면을 떠났다 돌아와도 입력하던 닉네임이 남는다", async () => {
    const user = userEvent.setup();
    const { unmount } = await render(<NicknameScreen />);
    await user.type(screen.getByLabelText("닉네임"), "초안");
    await unmount();

    await render(<NicknameScreen />);
    expect(screen.getByLabelText("닉네임")).toHaveDisplayValue("초안");
  });

  it("저장된 닉네임이 있으면 그 값으로 시작한다", async () => {
    useOnboardingStore.setState({ nickname: "출근요정" });
    await render(<NicknameScreen />);
    expect(screen.getByDisplayValue("출근요정")).toBeOnTheScreen();
  });
});
