import { MutationConfig, queryClient } from "@/lib/query-client";
import { deleteAllMakanKpa } from "@/services/apiMakanKpa";
import { useMutation } from "@tanstack/react-query";
import { getMakanKpasQueryKey } from "./useMakanKpas";

type UseDeleteAllMakanKpaParams = {
  mutationConfig?: MutationConfig<typeof deleteAllMakanKpa>;
};

export const useDeleteAllMakanKpa = (
  params: UseDeleteAllMakanKpaParams = {},
) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: deleteAllMakanKpa,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: getMakanKpasQueryKey() });
      params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateResult,
        context,
      );
    },
  });
};
