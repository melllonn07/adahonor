import { MutationConfig, queryClient } from "@/lib/query-client";
import { useMutation } from "@tanstack/react-query";
import { getNotificationsQueryKey } from "./useNotifications";
import { createNotification } from "@/services/apiNotifications";
import { Notification } from "@/types";

type UseCreateNotificationParams = {
  mutationConfig?: MutationConfig<typeof createNotification>;
};

export const useCreateNotification = (
  params: UseCreateNotificationParams = {},
) => {
  return useMutation({
    mutationFn: createNotification,
    ...params.mutationConfig,

    onMutate: async (newNotification) => {
      await queryClient.cancelQueries({ queryKey: getNotificationsQueryKey() });

      const previousNotifications = queryClient.getQueryData<Notification[]>(
        getNotificationsQueryKey(),
      );

      const Notifications = Array.isArray(newNotification)
        ? newNotification
        : [newNotification];

      const optimisticNotifications: Notification[] = Notifications.map(
        (Notification) => ({
          id: `temp-${crypto.randomUUID()}`,
          ...Notification,
        }),
      );

      queryClient.setQueryData<Notification[]>(
        getNotificationsQueryKey(),
        (old = []) => [...optimisticNotifications, ...old],
      );

      return {
        previousNotifications,
      };
    },

    onError: (error, variables, onMutateResult, context) => {
      queryClient.setQueryData(
        getNotificationsQueryKey(),
        onMutateResult?.previousNotifications,
      );
      params.mutationConfig?.onError?.(
        error,
        variables,
        onMutateResult,
        context,
      );
    },

    onSettled: (data, error, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({
        queryKey: getNotificationsQueryKey(),
      });
      params.mutationConfig?.onSettled?.(
        data,
        error,
        variables,
        onMutateResult,
        context,
      );
    },
  });
};
