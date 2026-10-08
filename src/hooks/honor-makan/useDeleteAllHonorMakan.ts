import { MutationConfig, queryClient } from "@/lib/query-client";
import { deleteAllHonorMakan } from "@/services/apiMakanHonor";
import { useMutation } from "@tanstack/react-query";
import { getHonorMakansQueryKey } from "./useHonorMakans";

type UseDeleteAllHonorMakanParams = {
  mutationConfig?: MutationConfig<typeof deleteAllHonorMakan>;
};

export const useDeleteAllHonorMakan = (
  params: UseDeleteAllHonorMakanParams = {},
) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: deleteAllHonorMakan,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: getHonorMakansQueryKey() });
      params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateResult,
        context,
      );
    },
  });
};
