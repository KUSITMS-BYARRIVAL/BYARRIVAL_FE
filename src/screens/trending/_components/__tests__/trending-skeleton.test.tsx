import { render, screen } from "@testing-library/react-native";

import { TrendingSkeleton } from "../trending-skeleton";

describe("TrendingSkeleton", () => {
  it("불러오는 중 라벨을 한 번만 노출한다", async () => {
    await render(<TrendingSkeleton />);
    expect(screen.getAllByLabelText("불러오는 중")).toHaveLength(1);
  });

  it("순위 원 자리를 5개 그린다", async () => {
    await render(<TrendingSkeleton />);
    const ranks = JSON.stringify(screen.toJSON()).match(/size-6 rounded-full/g);
    expect(ranks).toHaveLength(5);
  });
});
