import { MutationConfig, queryClient } from "@/lib/query-client";
import { deleteAllGajitukin } from "@/services/apiGajiPokok";
import { useMutation } from "@tanstack/react-query";
import { getGajiPokoksQueryKey } from "./useGajiPokoks";

type UseDeleteAllGajiPokokParams = {
  mutationConfig?: MutationConfig<typeof deleteAllGajitukin>;
};

export const useDeleteAllGajiPokok = (
  params: UseDeleteAllGajiPokokParams = {},
) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: deleteAllGajitukin,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: getGajiPokoksQueryKey() });
      params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateResult,
        context,
      );
    },
  });
};
