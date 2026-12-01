import { render, screen } from "@testing-library/react-native";

import { SmalltalkCardSkeleton } from "../smalltalk-card-skeleton";

describe("SmalltalkCardSkeleton", () => {
  it("질문 말풍선 자리 블록을 그린다", async () => {
    await render(<SmalltalkCardSkeleton />);
    expect(JSON.stringify(screen.toJSON())).toContain("rounded-tl-none");
  });
});
