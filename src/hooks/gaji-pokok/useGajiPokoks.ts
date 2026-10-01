import { QueryConfig } from "@/lib/query-client";
import { getGajiPokoks } from "@/services/apiGajiPokok";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getGajiPokoksQueryKey = () => ["gajiPokoks"];

export const getGajiPokoksQueryOptions = () => {
  return queryOptions({
    queryKey: getGajiPokoksQueryKey(),
    queryFn: getGajiPokoks,
  });
};

type UseGetGajiPokoksParams = {
  queryConfig?: QueryConfig<typeof getGajiPokoksQueryOptions>;
};

export const useGajiPokoks = (params: UseGetGajiPokoksParams = {}) => {
  return useQuery({
    ...getGajiPokoksQueryOptions(),
    ...params.queryConfig,
  });
};
