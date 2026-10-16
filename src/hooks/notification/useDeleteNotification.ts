import { MutationConfig, queryClient } from "@/lib/query-client";
import { deleteNotification } from "@/services/apiNotifications";
import { useMutation } from "@tanstack/react-query";
import { getNotificationsQueryKey } from "./useNotifications";

type UseDeleteNotificationParams = {
  mutationConfig?: MutationConfig<typeof deleteNotification>;
};

export const useDeleteNotification = (
  params: UseDeleteNotificationParams = {},
) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: deleteNotification,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: getNotificationsQueryKey() });
      params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateResult,
        context,
      );
    },
  });
};
