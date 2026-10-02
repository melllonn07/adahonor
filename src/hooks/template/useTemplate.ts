import { QueryConfig } from "@/lib/query-client";
import { getTemplateBySlug } from "@/services/apiTemplate";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getTemplateQueryKey = (slug: string) => ["template", slug];

export const getTemplateQueryOptions = (slug: string) => {
  return queryOptions({
    queryKey: getTemplateQueryKey(slug),
    queryFn: () => getTemplateBySlug(slug),
  });
};

type UseGetTemplateParams = {
  queryConfig?: QueryConfig<typeof getTemplateQueryOptions>;
  slug: string;
};

export const useTemplate = (params: UseGetTemplateParams) => {
  return useQuery({
    ...getTemplateQueryOptions(params.slug),
    ...params.queryConfig,
  });
};
