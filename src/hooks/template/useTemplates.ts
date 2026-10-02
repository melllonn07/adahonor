import { QueryConfig } from "@/lib/query-client";
import { getTemplates } from "@/services/apiTemplate";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getTemplatesQueryKey = () => ["templates"];

export const getTemplatesQueryOptions = () => {
  return queryOptions({
    queryKey: getTemplatesQueryKey(),
    queryFn: getTemplates,
  });
};

type UseGetTemplatesParams = {
  queryConfig?: QueryConfig<typeof getTemplatesQueryOptions>;
};

export const useTemplates = (params: UseGetTemplatesParams = {}) => {
  return useQuery({
    ...getTemplatesQueryOptions(),
    ...params.queryConfig,
  });
};
