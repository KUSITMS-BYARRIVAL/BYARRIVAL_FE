import { render, screen } from "@testing-library/react-native";

import { Skeleton } from "../skeleton";

describe("Skeleton", () => {
  it("넘긴 className을 기본 클래스와 함께 블록에 적용한다", async () => {
    await render(<Skeleton className="h-4 w-32" />);
    expect(JSON.stringify(screen.toJSON())).toContain(
      "rounded-sm bg-grey-200 h-4 w-32",
    );
  });

  it("블록을 스크린 리더에서 숨긴다", async () => {
    await render(<Skeleton className="h-4 w-32" />);
    expect(JSON.stringify(screen.toJSON())).toContain(
      '"accessibilityElementsHidden":true',
    );
  });
});
