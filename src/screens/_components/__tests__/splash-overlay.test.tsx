import { act, fireEvent, render, screen } from "@testing-library/react-native";
import * as SplashScreen from "expo-splash-screen";

import { SplashOverlay } from "../splash-overlay";

jest.mock("expo-splash-screen", () => ({ hide: jest.fn() }));
// 네이티브 Lottie 대신 재생 완료·실패 콜백만 넘겨받는 View로 바꾼다
jest.mock("lottie-react-native", () => {
  const { View } = jest.requireActual("react-native");
  return { __esModule: true, default: View };
});
jest.mock("@/assets/lottie/splash_logo.json", () => ({}));

const FADE_OUT_MS = 350;
const advance = (ms: number) => act(() => jest.advanceTimersByTime(ms));
const lottie = () => screen.getByTestId("splash-lottie");

describe("SplashOverlay", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    jest.useRealTimers();
    jest.clearAllMocks();
  });

  it("덮는 화면이 그려지면 기본 스플래시를 내린다", async () => {
    await render(<SplashOverlay isAppReady={false} onFinish={jest.fn()} />);
    expect(SplashScreen.hide).not.toHaveBeenCalled();

    await fireEvent(screen.getByTestId("splash-overlay"), "layout", {
      nativeEvent: { layout: {} },
    });
    expect(SplashScreen.hide).toHaveBeenCalledTimes(1);
  });

  it("애니메이션이 끝나고 앱도 준비되면 페이드 뒤 onFinish를 부른다", async () => {
    const onFinish = jest.fn();
    await render(<SplashOverlay isAppReady onFinish={onFinish} />);

    await act(() => fireEvent(lottie(), "animationFinish", false));
    await advance(FADE_OUT_MS);
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it("앱이 준비되지 않았으면 애니메이션이 끝나도 사라지지 않다가, 준비되면 사라진다", async () => {
    const onFinish = jest.fn();
    await render(<SplashOverlay isAppReady={false} onFinish={onFinish} />);

    await act(() => fireEvent(lottie(), "animationFinish", false));
    await advance(1000);
    expect(onFinish).not.toHaveBeenCalled();

    await screen.rerender(<SplashOverlay isAppReady onFinish={onFinish} />);
    await advance(FADE_OUT_MS);
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it("재생이 도중에 끊기면 바로 사라지지 않고, 3초가 지나면 사라진다", async () => {
    const onFinish = jest.fn();
    await render(<SplashOverlay isAppReady onFinish={onFinish} />);

    await act(() => fireEvent(lottie(), "animationFinish", true));
    await advance(1000);
    expect(onFinish).not.toHaveBeenCalled();

    await advance(2000);
    await advance(FADE_OUT_MS);
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it("애니메이션 재생에 실패해도 사라진다", async () => {
    const onFinish = jest.fn();
    await render(<SplashOverlay isAppReady onFinish={onFinish} />);

    await act(() => fireEvent(lottie(), "animationFailure", "load error"));
    await advance(FADE_OUT_MS);
    expect(onFinish).toHaveBeenCalledTimes(1);
  });
});
