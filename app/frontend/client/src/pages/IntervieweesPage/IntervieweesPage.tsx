import { IntervieweesPageBody } from "./IntervieweesPageBody";
import { IntervieweesPageHeader } from "./IntervieweesPageHeader";

export const IntervieweesPage = () => {
  return (
    <div className="h-full pr-8 pt-6 w-full">
      <IntervieweesPageHeader />
      <IntervieweesPageBody />
    </div>
  );
};
