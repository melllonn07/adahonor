import { QueryConfig } from "@/lib/query-client";
import { getNotifications } from "@/services/apiNotifications";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getNotificationsQueryKey = () => ["notifications"];

export const getNotificationsQueryOptions = () => {
  return queryOptions({
    queryKey: getNotificationsQueryKey(),
    queryFn: getNotifications,
  });
};

type UseGetNotificationsParams = {
  queryConfig?: QueryConfig<typeof getNotificationsQueryOptions>;
};

export const useNotifications = (params: UseGetNotificationsParams = {}) => {
  return useQuery({
    ...getNotificationsQueryOptions(),
    ...params.queryConfig,
  });
};
