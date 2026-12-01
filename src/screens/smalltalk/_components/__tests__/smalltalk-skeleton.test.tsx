import { render, screen } from "@testing-library/react-native";

import { SmalltalkSkeleton } from "../smalltalk-skeleton";

describe("SmalltalkSkeleton", () => {
  it("불러오는 중 라벨을 한 번만 노출한다", async () => {
    await render(<SmalltalkSkeleton />);
    expect(screen.getAllByLabelText("불러오는 중")).toHaveLength(1);
  });

  it("카드 자리를 3장 그린다", async () => {
    await render(<SmalltalkSkeleton />);
    const bubbles = JSON.stringify(screen.toJSON()).match(/rounded-tl-none/g);
    expect(bubbles).toHaveLength(3);
  });
});
