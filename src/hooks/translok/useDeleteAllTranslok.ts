import { MutationConfig, queryClient } from "@/lib/query-client";
import { deleteAllTranslok } from "@/services/apiTranslok";
import { useMutation } from "@tanstack/react-query";
import { getTransloksQueryKey } from "./useTransloks";

type UseDeleteAllTranslokParams = {
  mutationConfig?: MutationConfig<typeof deleteAllTranslok>;
};

export const useDeleteAllTranslok = (
  params: UseDeleteAllTranslokParams = {},
) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: deleteAllTranslok,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: getTransloksQueryKey() });
      params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateResult,
        context,
      );
    },
  });
};
