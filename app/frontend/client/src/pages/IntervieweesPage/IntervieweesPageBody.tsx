import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IntervieweesPageTable } from "./IntervieweesPageTable";
import { useAppSelector } from "@/hooks/hooks";
import {
  selectEvents,
  selectSearchTerm,
} from "@/features/calendar/calendarSlice";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";

export const IntervieweesPageBody = () => {
  const searchTerm = useAppSelector(selectSearchTerm);
  const events = useAppSelector(selectEvents);

  const filteredEmployees =
    events?.filter((employee: { title: string }) =>
      employee.title.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <Card>
      <CardContent>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>{ElokalesKeys.INTERVIEWEES_LIST_TITLE}</CardTitle>
            <CardDescription>
              {ElokalesKeys.INTERVIEWEES_TOTAL} {filteredEmployees?.length || 0}
            </CardDescription>
          </div>
        </CardHeader>
        <IntervieweesPageTable />
      </CardContent>
    </Card>
  );
};
