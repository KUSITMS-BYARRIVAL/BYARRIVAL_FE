import { render, screen } from "@testing-library/react-native";

import { NotificationsSkeleton } from "../notifications-skeleton";

describe("NotificationsSkeleton", () => {
  it("불러오는 중 라벨을 한 번만 노출한다", async () => {
    await render(<NotificationsSkeleton />);
    expect(screen.getAllByLabelText("불러오는 중")).toHaveLength(1);
  });

  it("알림 행 자리 3줄을 그린다", async () => {
    await render(<NotificationsSkeleton />);
    const icons = JSON.stringify(screen.toJSON()).match(
      /size-\[38px\] rounded-full/g,
    );
    expect(icons).toHaveLength(3);
  });
});
