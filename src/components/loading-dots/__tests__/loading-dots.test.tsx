import { render, screen } from "@testing-library/react-native";

import { LoadingDots } from "../loading-dots";

describe("LoadingDots", () => {
  it("스크린 리더에 불러오는 중으로 알린다", async () => {
    await render(<LoadingDots />);
    expect(screen.getByLabelText("불러오는 중")).toBeOnTheScreen();
  });

  it("점 색 클래스를 넘기면 세 점 모두에 적용한다", async () => {
    await render(<LoadingDots dotClassName="bg-white" />);
    const dotClasses = JSON.stringify(screen.toJSON()).match(
      /size-2\.5 rounded-full [^"]*/g,
    );
    expect(dotClasses).toEqual(Array(3).fill("size-2.5 rounded-full bg-white"));
  });
});
