import { render, screen } from "@testing-library/react-native";

import { Skeleton } from "../skeleton";

describe("Skeleton", () => {
  it("넘긴 className을 기본 클래스와 함께 블록에 적용한다", async () => {
    await render(<Skeleton className="h-4 w-32" />);
    expect(JSON.stringify(screen.toJSON())).toContain(
      "rounded-sm bg-grey-200 h-4 w-32",
    );
  });

  // 네이티브 드라이버 애니메이션은 jest에서 진행되지 않아, 나타나는 과정은 기기에서 확인한다
  it("빨리 끝나는 로딩에서 번쩍이지 않도록 처음에는 보이지 않는다", async () => {
    await render(<Skeleton className="h-4 w-32" />);
    expect(JSON.stringify(screen.toJSON())).toContain('"opacity":0');
  });

  it("블록을 스크린 리더에서 숨긴다", async () => {
    await render(<Skeleton className="h-4 w-32" />);
    expect(JSON.stringify(screen.toJSON())).toContain(
      '"accessibilityElementsHidden":true',
    );
  });
});
