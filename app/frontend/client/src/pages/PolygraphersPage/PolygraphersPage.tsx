import { PolygraphersPageBody } from "./PolygraphersPageBody";
import { PolygraphersPageHeader } from "./PolygraphersPageHeader";

export const PolygraphersPage = () => {
  return (
    <div className="h-full pr-8 pt-6 w-full">
      <PolygraphersPageHeader />
      <PolygraphersPageBody />
    </div>
  );
};
