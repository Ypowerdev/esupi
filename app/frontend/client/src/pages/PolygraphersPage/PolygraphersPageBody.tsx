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
import { PolygraphersPageTable } from "./PolygraphersPageTable";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";

export const PolygraphersPageBody = () => {
  const searchTerm = useAppSelector(selectSearchTerm);
  const polygraphers = useAppSelector(selectPolygraphers);
  const filtered = polygraphers.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <Card>
      <CardContent>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>{ElokalesKeys.POLYGRAPHERS_LIST}</CardTitle>
            <CardDescription>
              {ElokalesKeys.TOTAL} {filtered.length}
            </CardDescription>
          </div>
        </CardHeader>
        <PolygraphersPageTable />
      </CardContent>
    </Card>
  );
};
