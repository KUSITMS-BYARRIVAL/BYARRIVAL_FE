import { render, screen } from "@testing-library/react-native";

import { HomeSkeleton } from "../home-skeleton";

describe("HomeSkeleton", () => {
  it("불러오는 중 라벨을 한 번만 노출한다", async () => {
    await render(<HomeSkeleton />);
    expect(screen.getAllByLabelText("불러오는 중")).toHaveLength(1);
  });

  it("스트릭 카드 자리 블록을 그린다", async () => {
    await render(<HomeSkeleton />);
    expect(JSON.stringify(screen.toJSON())).toContain("h-[175px]");
  });
});
