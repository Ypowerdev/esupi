import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppSelector } from "@/hooks/hooks";
import {
  selectPolygraphers,
  selectSearchTerm,
} from "@/features/polygraphers/polygraphersSlice";

import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";
import {
  selectHrSearchTerm,
  selectHrSpecialists,
} from "@/features/hrSpecialists/hrSpecialistsSlice";
import { HrSpecialistsPageTable } from "./HrSpecialistsPageTable";
import { useGetHrQuery } from "@/features/hrSpecialists/hrSpecialistsApi";

export const HrSpecialistsPageBody = () => {
  const { data: hrSpecialistsResponse, isLoading } = useGetHrQuery();
  const hrSpecialists = hrSpecialistsResponse?.data || [];
  // const hrSpecialists = useAppSelector(selectHrSpecialists);
  const searchTerm = useAppSelector(selectHrSearchTerm);
  const filtered = hrSpecialists.filter((hr) =>
    hr.fullname.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <Card>
      <CardContent>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>{ElokalesKeys.HR_SPECIALISTS_LIST}</CardTitle>
            <CardDescription>
              {ElokalesKeys.TOTAL} {filtered.length}
            </CardDescription>
          </div>
        </CardHeader>
        <HrSpecialistsPageTable />
      </CardContent>
    </Card>
  );
};
