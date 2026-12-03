import { render, screen, userEvent } from "@testing-library/react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ERROR_FALLBACK } from "@/screens/_constants";

import { ErrorFallback } from "../error-fallback";

const INITIAL_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

const renderFallback = (resetError = jest.fn()) =>
  render(
    <SafeAreaProvider initialMetrics={INITIAL_METRICS}>
      <ErrorFallback resetError={resetError} />
    </SafeAreaProvider>,
  );

describe("ErrorFallback", () => {
  it("제목과 설명 문구를 보여준다", async () => {
    await renderFallback();

    expect(screen.getByText(ERROR_FALLBACK.title)).toBeOnTheScreen();
    expect(screen.getByText(ERROR_FALLBACK.description)).toBeOnTheScreen();
  });

  it("다시 시도 버튼을 보여준다", async () => {
    await renderFallback();

    expect(screen.getByText(ERROR_FALLBACK.retryLabel)).toBeOnTheScreen();
  });

  it("다시 시도를 누르면 resetError를 한 번 부른다", async () => {
    const resetError = jest.fn();
    await renderFallback(resetError);

    await userEvent.press(screen.getByText(ERROR_FALLBACK.retryLabel));

    expect(resetError).toHaveBeenCalledTimes(1);
  });
});
