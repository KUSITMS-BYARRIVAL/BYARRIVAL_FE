import { render, screen, userEvent } from "@testing-library/react-native";

import { StreakCard } from "../streak-card";

// 네이티브 Lottie 대신 View로 바꿔 testID만 확인한다
jest.mock("lottie-react-native", () => {
  const { View } = jest.requireActual("react-native");
  return { __esModule: true, default: View };
});

describe("StreakCard", () => {
  it("닉네임·유형별 길 이름·연속일·최장일을 보여주고 누르면 onPress를 호출한다", async () => {
    const user = userEvent.setup();
    const onPress = jest.fn();
    await render(
      <StreakCard
        nickname="출근러"
        route="등굣길"
        userType="worker"
        streakDays={7}
        longestDays={12}
        onPress={onPress}
      />,
    );
    expect(screen.getByText("출근러님과의 등굣길")).toBeOnTheScreen();
    expect(screen.getByText("7")).toBeOnTheScreen();
    expect(screen.getByText("최장 12일")).toBeOnTheScreen();
    await user.press(screen.getByRole("button"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["worker", require("@/assets/lottie/bear_worker_bounce.json")],
    ["student", require("@/assets/lottie/bear_home_student_bounce.json")],
    ["other", require("@/assets/lottie/bear_home_other_bounce.json")],
  ] as const)("%s 유형이면 그 유형의 곰을 보여준다", async (userType, bear) => {
    await render(
      <StreakCard
        nickname="출근러"
        route="출근길"
        userType={userType}
        streakDays={0}
        longestDays={0}
      />,
    );
    expect(screen.getByTestId(`streak-bear-${userType}`)).toHaveProp(
      "source",
      bear,
    );
  });
});
