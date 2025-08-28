import { useGetPolygraphersQuery } from "@/features/polygraphers/polygraphersApi";
import { PolygraphersPageBody } from "./PolygraphersPageBody";
import { PolygraphersPageHeader } from "./PolygraphersPageHeader";
import Loader from "@/components/Loader/Loader";

export const PolygraphersPage = () => {
  const { data, isLoading } = useGetPolygraphersQuery();

  const polygraphers = data?.data || [];

  return (
    <div className="h-full pr-8 pt-6 w-full">
      <Loader isLoading={isLoading} />
      <PolygraphersPageHeader polygraphers={polygraphers} />
      <PolygraphersPageBody polygraphers={polygraphers} />
    </div>
  );
};
