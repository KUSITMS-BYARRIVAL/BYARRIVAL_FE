import { render, screen } from "@testing-library/react-native";

import { ArchiveSkeleton } from "../archive-skeleton";

const countThumbnails = () =>
  JSON.stringify(screen.toJSON()).match(/size-\[60px\]/g)?.length ?? 0;

describe("ArchiveSkeleton", () => {
  it("불러오는 중 라벨을 한 번만 노출한다", async () => {
    await render(<ArchiveSkeleton tab="article" />);
    expect(screen.getAllByLabelText("불러오는 중")).toHaveLength(1);
  });

  it("기사 탭은 썸네일 자리를 3개 그린다", async () => {
    await render(<ArchiveSkeleton tab="article" />);
    expect(countThumbnails()).toBe(3);
  });

  it("스몰토크 탭은 썸네일 자리를 그리지 않는다", async () => {
    await render(<ArchiveSkeleton tab="smalltalk" />);
    expect(countThumbnails()).toBe(0);
  });
});
