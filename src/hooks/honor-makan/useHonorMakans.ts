import { QueryConfig } from "@/lib/query-client";
import { getHonorMakans } from "@/services/apiMakanHonor";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getHonorMakansQueryKey = () => ["honorMakans"];

export const getHonorMakansQueryOptions = () => {
  return queryOptions({
    queryKey: getHonorMakansQueryKey(),
    queryFn: getHonorMakans,
  });
};

type UseGetHonorMakansParams = {
  queryConfig?: QueryConfig<typeof getHonorMakansQueryOptions>;
};

export const useHonorMakans = (params: UseGetHonorMakansParams = {}) => {
  return useQuery({
    ...getHonorMakansQueryOptions(),
    ...params.queryConfig,
  });
};
