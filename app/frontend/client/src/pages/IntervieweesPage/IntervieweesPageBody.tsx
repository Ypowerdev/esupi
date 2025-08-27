import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IntervieweesPageTable } from "./IntervieweesPageTable";
import { useAppSelector } from "@/hooks/hooks";
import { selectSearchTerm } from "@/features/calendar/calendarSlice";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";
import { Status } from "@/shared/types/Status";
import { useGetIntervieweesQuery } from "@/features/interviewees/IntervieweesApi";
import { Loader2 } from "lucide-react";

export const IntervieweesPageBody = () => {
  const searchTerm = useAppSelector(selectSearchTerm);
  const { data: intervieweesResponse, isLoading } = useGetIntervieweesQuery();
  const interviewees = intervieweesResponse?.data || [];

  const filteredEmployees =
    interviewees
      ?.filter((employee: { fullName: string }) =>
        employee.fullName.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort(
        (a, b) =>
          new Date(b.examination_date).getTime() -
          new Date(a.examination_date).getTime()
      ) || [];

  const onChangeStatus = (id: string, status: Status) => {
    console.log(id, status);
  };

  console.log(isLoading);

  return (
    <Card>
      <CardContent>
        {isLoading ? (
          <div className="h-[400px] flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <CardHeader className="flex flex-row items-center justify-between pb-2 px-0">
              <div>
                <CardTitle>{ElokalesKeys.INTERVIEWEES_LIST_TITLE}</CardTitle>
                <CardDescription>
                  {ElokalesKeys.INTERVIEWEES_TOTAL}{" "}
                  {filteredEmployees?.length || 0}
                </CardDescription>
              </div>
            </CardHeader>
            <IntervieweesPageTable
              filteredEmployees={filteredEmployees}
              onChangeStatus={onChangeStatus}
            />
          </>
        )}
      </CardContent>
    </Card>
  );
};
