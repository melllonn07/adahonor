import { QueryConfig } from "@/lib/query-client";
import { getTemplate } from "@/services/apiTemplate";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getTemplateQueryKey = () => ["template"];

export const getTemplateQueryOptions = () => {
  return queryOptions({
    queryKey: getTemplateQueryKey(),
    queryFn: getTemplate,
  });
};

type UseGetTemplateParams = {
  queryConfig?: QueryConfig<typeof getTemplateQueryOptions>;
};

export const useTemplate = (params: UseGetTemplateParams = {}) => {
  return useQuery({
    ...getTemplateQueryOptions(),
    ...params.queryConfig,
  });
};
