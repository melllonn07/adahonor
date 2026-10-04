import { QueryConfig } from "@/lib/query-client";
import { getMakanKpas } from "@/services/apiMakanKpa";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getMakanKpasQueryKey = () => ["makanKpas"];

export const getMakanKpasQueryOptions = () => {
  return queryOptions({
    queryKey: getMakanKpasQueryKey(),
    queryFn: getMakanKpas,
  });
};

type UseGetMakanKpasParams = {
  queryConfig?: QueryConfig<typeof getMakanKpasQueryOptions>;
};

export const useMakanKpas = (params: UseGetMakanKpasParams = {}) => {
  return useQuery({
    ...getMakanKpasQueryOptions(),
    ...params.queryConfig,
  });
};
