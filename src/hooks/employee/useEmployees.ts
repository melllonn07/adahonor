import { QueryConfig } from "@/lib/query-client";
import { getEmployees } from "@/services/apiEmployee";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getEmployeesQueryKey = () => ["employees"];

export const getEmployeesQueryOptions = () => {
  return queryOptions({
    queryKey: getEmployeesQueryKey(),
    queryFn: getEmployees,
  });
};

type UseGetEmployeesParams = {
  queryConfig?: QueryConfig<typeof getEmployeesQueryOptions>;
};

export const useEmployees = (params: UseGetEmployeesParams = {}) => {
  return useQuery({
    ...getEmployeesQueryOptions(),
    ...params.queryConfig,
  });
};
