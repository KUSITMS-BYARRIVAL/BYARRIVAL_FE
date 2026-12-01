import {
  act,
  fireEvent,
  render,
  screen,
  userEvent,
} from "@testing-library/react-native";
import type { ComponentProps } from "react";
import { Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { BottomSheet } from "../bottom-sheet";

const METRICS = {
  frame: { x: 0, y: 0, width: 393, height: 852 },
  insets: { top: 0, left: 0, right: 0, bottom: 34 },
};

async function renderSheet(visible = true) {
  const onClose = jest.fn();
  const onButtonPress = jest.fn();
  const onDismiss = jest.fn();
  await render(
    <BottomSheet
      visible={visible}
      title="정렬"
      onClose={onClose}
      buttonLabel="적용"
      onButtonPress={onButtonPress}
      onDismiss={onDismiss}
    >
      <Text>본문</Text>
    </BottomSheet>,
    {
      wrapper: ({ children }) => (
        <SafeAreaProvider initialMetrics={METRICS}>{children}</SafeAreaProvider>
      ),
    },
  );
  return { onClose, onButtonPress, onDismiss };
}

function Sheet(props: Partial<ComponentProps<typeof BottomSheet>>) {
  return (
    <SafeAreaProvider initialMetrics={METRICS}>
      <BottomSheet
        visible
        title="정렬"
        onClose={jest.fn()}
        buttonLabel="적용"
        onButtonPress={jest.fn()}
        {...props}
      >
        <Text>본문</Text>
      </BottomSheet>
    </SafeAreaProvider>
  );
}

describe("BottomSheet", () => {
  it("제목·본문·버튼을 렌더한다", async () => {
    await renderSheet();
    expect(screen.getByRole("header", { name: "정렬" })).toBeOnTheScreen();
    expect(screen.getByText("본문")).toBeOnTheScreen();
  });

  it("버튼을 누르면 onButtonPress를 호출한다", async () => {
    const user = userEvent.setup();
    const { onButtonPress, onClose } = await renderSheet();
    await user.press(screen.getByRole("button", { name: "적용" }));
    expect(onButtonPress).toHaveBeenCalledTimes(1);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("손잡이 닫기 버튼을 누르면 onClose를 호출한다", async () => {
    const user = userEvent.setup();
    const { onClose } = await renderSheet();
    await user.press(screen.getByRole("button", { name: "닫기" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("바깥 딤을 누르면 onClose를 호출한다", async () => {
    const user = userEvent.setup();
    const { onClose } = await renderSheet();
    // 시트가 accessibilityViewIsModal이라 딤은 접근성 트리에서 숨겨진다
    await user.press(
      screen.getByRole("button", {
        name: "배경 닫기",
        includeHiddenElements: true,
      }),
    );
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("스크린리더 이스케이프 제스처로 onClose를 호출한다", async () => {
    const { onClose } = await renderSheet();
    // 이스케이프 제스처는 userEvent로 낼 수 없어 이벤트를 직접 보낸다
    await fireEvent(
      screen.getByRole("header", { name: "정렬" }).parent!,
      "accessibilityEscape",
    );
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("Modal이 닫힘을 마치면 onDismiss를 호출한다", async () => {
    const { onDismiss } = await renderSheet();
    // 닫힘 완료는 네이티브 Modal이 보내는 이벤트라 직접 보낸다. dismiss는 버블링되지 않아 Modal(SafeAreaProvider 래퍼의 첫 자식)에 보낸다
    const modal = screen.root!.children[0];
    if (typeof modal === "string") throw new Error("Modal을 찾지 못함");
    await fireEvent(modal, "dismiss");
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("visible이 false면 렌더하지 않는다", async () => {
    await renderSheet(false);
    expect(screen.queryByText("정렬")).toBeNull();
  });

  describe("닫힘 애니메이션", () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it("닫으면 내려가는 애니메이션이 끝난 뒤에 사라진다", async () => {
      const { rerender } = await render(<Sheet />);
      await act(() => jest.runAllTimers());
      await rerender(<Sheet visible={false} />);
      expect(screen.getByText("정렬")).toBeOnTheScreen();
      await act(() => jest.runAllTimers());
      expect(screen.queryByText("정렬")).toBeNull();
    });

    it("animationType이 none이면 닫을 때 바로 사라진다", async () => {
      const { rerender } = await render(<Sheet />);
      await act(() => jest.runAllTimers());
      await rerender(<Sheet visible={false} animationType="none" />);
      expect(screen.queryByText("정렬")).toBeNull();
    });

    it("닫히는 중에 다시 열면 사라지지 않는다", async () => {
      const { rerender } = await render(<Sheet />);
      await act(() => jest.runAllTimers());
      await rerender(<Sheet visible={false} />);
      await rerender(<Sheet visible />);
      await act(() => jest.runAllTimers());
      expect(screen.getByText("정렬")).toBeOnTheScreen();
    });

    it("닫히는 중에는 버튼·딤을 눌러도 호출하지 않는다", async () => {
      const onButtonPress = jest.fn();
      const onClose = jest.fn();
      const props = { onButtonPress, onClose };
      const { rerender } = await render(<Sheet {...props} />);
      await act(() => jest.runAllTimers());
      await rerender(<Sheet {...props} visible={false} />);
      await fireEvent.press(screen.getByText("적용"));
      await fireEvent.press(
        screen.getByRole("button", {
          name: "배경 닫기",
          includeHiddenElements: true,
        }),
      );
      expect(onButtonPress).not.toHaveBeenCalled();
      expect(onClose).not.toHaveBeenCalled();
    });
  });
});
