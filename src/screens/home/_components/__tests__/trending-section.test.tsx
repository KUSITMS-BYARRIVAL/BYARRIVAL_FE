import { render, screen, userEvent } from "@testing-library/react-native";

import { posthog } from "@/lib/analytics";

import { TrendingSection } from "../trending-section";

const CHIPS = [
  {
    label: "내 직군 · 기획·마케팅",
    jobGroup: "PLANNING_MARKETING",
    isAggregating: false,
    articles: [
      { title: "직군 기사 1", url: "https://example.com/j1", viewers: 1234 },
      { title: "직군 기사 2", url: "https://example.com/j2", viewers: 97 },
    ],
  },
  {
    label: "전체",
    jobGroup: null,
    isAggregating: false,
    articles: [
      { title: "전체 기사 1", url: "https://example.com/a1", viewers: 64 },
    ],
  },
];

const renderSection = (
  props: Partial<Parameters<typeof TrendingSection>[0]> = {},
) =>
  render(
    <TrendingSection
      route="출근길"
      person="직장인"
      userType="worker"
      chips={CHIPS}
      onSeeAllPress={jest.fn()}
      onArticlePress={jest.fn()}
      {...props}
    />,
  );

const jobGroupChip = () =>
  screen.getByRole("button", { name: "내 직군 · 기획·마케팅" });
const allChip = () => screen.getByRole("button", { name: "전체" });

describe("TrendingSection", () => {
  it("기본은 첫 번째 칩이 선택되고 그 칩의 기사 목록을 보여준다", async () => {
    await renderSection();
    expect(jobGroupChip()).toBeSelected();
    expect(allChip()).not.toBeSelected();
    expect(screen.getByText("직군 기사 1")).toBeOnTheScreen();
    expect(screen.getByText("직군 기사 2")).toBeOnTheScreen();
    expect(screen.queryByText("전체 기사 1")).toBeNull();
  });

  it("전체 칩을 누르면 전체 기사 목록으로 바뀌고 전체 칩이 선택된다", async () => {
    const user = userEvent.setup();
    await renderSection();
    await user.press(allChip());
    expect(allChip()).toBeSelected();
    expect(jobGroupChip()).not.toBeSelected();
    expect(screen.getByText("전체 기사 1")).toBeOnTheScreen();
    expect(screen.queryByText("직군 기사 1")).toBeNull();
  });

  it("전체에서 내 직군 칩을 다시 누르면 직군 기사 목록으로 돌아온다", async () => {
    const user = userEvent.setup();
    await renderSection();
    await user.press(allChip());
    await user.press(jobGroupChip());
    expect(jobGroupChip()).toBeSelected();
    expect(screen.getByText("직군 기사 1")).toBeOnTheScreen();
    expect(screen.queryByText("전체 기사 1")).toBeNull();
  });

  it("유형별 길 이름을 제목에 넣는다", async () => {
    await renderSection({ route: "이동길" });
    expect(screen.getByText("지금 이동길에서 많이 봐요")).toBeOnTheScreen();
  });

  it("보고 있는 사람 수를 천 단위로 구분해 보여준다", async () => {
    await renderSection();
    expect(
      screen.getByText("오늘 출근길 직장인 1,234명이 보고 있어요."),
    ).toBeOnTheScreen();
  });

  it("기사를 누르면 그 기사의 url로 onArticlePress를 호출한다", async () => {
    const user = userEvent.setup();
    const onArticlePress = jest.fn();
    await renderSection({ onArticlePress });
    await user.press(screen.getByText("직군 기사 2"));
    expect(onArticlePress).toHaveBeenCalledWith("https://example.com/j2");
  });

  it("전체보기를 누르면 지금 고른 칩 위치를 넘긴다", async () => {
    const user = userEvent.setup();
    const onSeeAllPress = jest.fn();
    await renderSection({ onSeeAllPress });
    await user.press(screen.getByText("전체"));
    await user.press(screen.getByRole("button", { name: "전체보기" }));
    expect(onSeeAllPress).toHaveBeenCalledWith(1);
  });

  it("고른 직군이 여러 개면 받은 순서대로 칩을 모두 보여준다", async () => {
    const user = userEvent.setup();
    const designChip = {
      label: "내 직군 · 디자인",
      jobGroup: "DESIGN",
      isAggregating: false,
      articles: [
        { title: "디자인 기사", url: "https://example.com/d1", viewers: 5 },
      ],
    };
    await renderSection({ chips: [CHIPS[0]!, designChip, CHIPS[1]!] });
    const labels = screen
      .getAllByText(/^(내 직군 · .+|전체)$/)
      .map((text) => text.props.children);
    expect(labels).toEqual([
      "내 직군 · 기획·마케팅",
      "내 직군 · 디자인",
      "전체",
    ]);
    await user.press(screen.getByRole("button", { name: "내 직군 · 디자인" }));
    expect(screen.getByText("디자인 기사")).toBeOnTheScreen();
  });

  it("선택한 칩이 집계중이면 기사 목록 대신 집계중 카드를 보여주고 칩은 그대로 둔다", async () => {
    const user = userEvent.setup();
    await renderSection({
      chips: [
        CHIPS[0]!,
        { label: "전체", jobGroup: null, isAggregating: true, articles: [] },
      ],
    });
    expect(screen.queryByText("데이터를 집계중입니다.")).toBeNull();
    await user.press(allChip());
    expect(screen.getByText("데이터를 집계중입니다.")).toBeOnTheScreen();
    expect(screen.queryByText("직군 기사 1")).toBeNull();
    expect(jobGroupChip()).toBeOnTheScreen();
    expect(allChip()).toBeOnTheScreen();
  });

  it("다시 받은 칩이 줄어 선택한 칩이 없어지면 마지막 칩을 선택한다", async () => {
    const user = userEvent.setup();
    const designChip = {
      label: "내 직군 · 디자인",
      jobGroup: "DESIGN",
      isAggregating: false,
      articles: [
        { title: "디자인 기사", url: "https://example.com/d1", viewers: 5 },
      ],
    };
    const props = {
      route: "출근길",
      person: "직장인",
      userType: "worker" as const,
      onSeeAllPress: jest.fn(),
      onArticlePress: jest.fn(),
    };
    await render(
      <TrendingSection {...props} chips={[CHIPS[0]!, designChip, CHIPS[1]!]} />,
    );
    await user.press(allChip());
    await screen.rerender(<TrendingSection {...props} chips={CHIPS} />);
    expect(allChip()).toBeSelected();
    expect(screen.getByText("전체 기사 1")).toBeOnTheScreen();
  });

  describe("집계중 이벤트", () => {
    const AGGREGATING_ALL = {
      label: "전체",
      jobGroup: null,
      isAggregating: true,
      articles: [],
    };

    beforeEach(() => jest.mocked(posthog.capture).mockClear());

    it("선택한 칩이 집계중이면 home_aggregating_view를 칩 값과 함께 1번만 보낸다", async () => {
      const user = userEvent.setup();
      await renderSection({ chips: [AGGREGATING_ALL, CHIPS[0]!] });
      await user.press(jobGroupChip());
      await user.press(allChip());

      expect(posthog.capture).toHaveBeenCalledTimes(1);
      expect(posthog.capture).toHaveBeenCalledWith("home_aggregating_view", {
        screen: "home",
        chip: "all",
      });
    });

    it("집계중인 칩이 직군이면 직군 코드를 chip으로 보낸다", async () => {
      await renderSection({
        chips: [{ ...CHIPS[0]!, isAggregating: true, articles: [] }],
      });

      expect(posthog.capture).toHaveBeenCalledWith("home_aggregating_view", {
        screen: "home",
        chip: "PLANNING_MARKETING",
      });
    });

    it("다시 렌더해도 추가로 보내지 않는다", async () => {
      await renderSection({ chips: [AGGREGATING_ALL] });
      await screen.rerender(
        <TrendingSection
          route="출근길"
          person="직장인"
          userType="worker"
          chips={[AGGREGATING_ALL]}
          onSeeAllPress={jest.fn()}
          onArticlePress={jest.fn()}
        />,
      );

      expect(posthog.capture).toHaveBeenCalledTimes(1);
    });

    it("집계중인 칩이 없으면 보내지 않는다", async () => {
      await renderSection();

      expect(posthog.capture).not.toHaveBeenCalled();
    });
  });

  it("선택한 칩의 기사가 없으면 기사 행을 그리지 않는다", async () => {
    await renderSection({
      chips: [
        { label: "전체", jobGroup: null, isAggregating: false, articles: [] },
      ],
    });
    expect(screen.queryByText(/명이 보고 있어요/)).toBeNull();
  });
});
