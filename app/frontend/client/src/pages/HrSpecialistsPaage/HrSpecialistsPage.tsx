import { HrSpecialistsPageBody } from "./HrSpecialistsPageBody";
import { HrSpecialistsPageHeader } from "./HrSpecialistsPageHeader";

export const HrSpecialistsPage = () => {
  return (
    <div className="h-full pr-8 pt-6 w-full">
      <HrSpecialistsPageHeader />
      <HrSpecialistsPageBody />
    </div>
  );
};
