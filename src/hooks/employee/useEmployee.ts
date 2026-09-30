import { QueryConfig } from "@/lib/query-client";
import { getEmployeeById } from "@/services/apiEmployee";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getEmployeeQueryKey = (employeeId: string) => [
  "employee",
  employeeId,
];

export const getEmployeeQueryOptions = (employeeId: string) => {
  return queryOptions({
    queryKey: getEmployeeQueryKey(employeeId),
    queryFn: () => getEmployeeById(employeeId),
  });
};

type UseGetEmployeeParams = {
  queryConfig?: QueryConfig<typeof getEmployeeQueryOptions>;
  employeeId: string;
};

export const useEmployee = (params: UseGetEmployeeParams) => {
  return useQuery({
    ...getEmployeeQueryOptions(params.employeeId),
    ...params.queryConfig,
  });
};
