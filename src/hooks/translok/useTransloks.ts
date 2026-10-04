import { QueryConfig } from "@/lib/query-client";
import { getTransloks } from "@/services/apiTranslok";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getTransloksQueryKey = () => ["transloks"];

export const getTransloksQueryOptions = () => {
  return queryOptions({
    queryKey: getTransloksQueryKey(),
    queryFn: getTransloks,
  });
};

type UseGetTransloksParams = {
  queryConfig?: QueryConfig<typeof getTransloksQueryOptions>;
};

export const useTransloks = (params: UseGetTransloksParams = {}) => {
  return useQuery({
    ...getTransloksQueryOptions(),
    ...params.queryConfig,
  });
};
