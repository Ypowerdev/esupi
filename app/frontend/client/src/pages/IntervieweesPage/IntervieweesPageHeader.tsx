import { Input } from "@/components/ui/input";
import {
  selectSearchTerm,
  setSearchTerm,
} from "@/features/calendar/calendarSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";

export const IntervieweesPageHeader = () => {
  const dispatch = useAppDispatch();
  const searchTerm = useAppSelector(selectSearchTerm);

  return (
    <div className="flex justify-between items-center mb-6 mt-5">
      <h1 className="text-2xl font-bold">{ElokalesKeys.INTERVIEWEES_LIST}</h1>
      <div className="flex items-center space-x-2">
        <div className="relative">
          <Input
            placeholder={ElokalesKeys.SEARCH}
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            className="max-w-sm"
          />
        </div>
      </div>
    </div>
  );
};
