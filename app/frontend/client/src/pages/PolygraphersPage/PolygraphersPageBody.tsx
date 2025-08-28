import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppSelector } from "@/hooks/hooks";
import { selectSearchTerm } from "@/features/polygraphers/polygraphersSlice";
import { PolygraphersPageTable } from "./PolygraphersPageTable";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";
import { Polygrapher } from "@/shared/types/Polygrapher/Polygrapher";

interface PolygraphersPageBodyProps {
  polygraphers: Polygrapher[];
}

export const PolygraphersPageBody = ({
  polygraphers,
}: PolygraphersPageBodyProps) => {
  const searchTerm = useAppSelector(selectSearchTerm);
  const filtered = polygraphers.filter((p) =>
    p.fullName.toLowerCase().includes(searchTerm.toLowerCase())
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
        <PolygraphersPageTable polygraphers={polygraphers} />
      </CardContent>
    </Card>
  );
};
