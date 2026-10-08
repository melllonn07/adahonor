import { MutationConfig, queryClient } from "@/lib/query-client";
import { importHonorMakanFromGoogleSheet } from "@/services/apiMakanHonor";
import { HonorMakan } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { getHonorMakansQueryKey } from "./useHonorMakans";

type UseCreateHonorMakanWithLinkParams = {
  mutationConfig?: MutationConfig<typeof importHonorMakanFromGoogleSheet>;
};

export const useCreateHonorMakanWithLink = (
  params: UseCreateHonorMakanWithLinkParams = {},
) => {
  return useMutation({
    mutationFn: importHonorMakanFromGoogleSheet,
    ...params.mutationConfig,

    onMutate: async (newHonorMakan) => {
      await queryClient.cancelQueries({ queryKey: getHonorMakansQueryKey() });

      const previousHonorMakans = queryClient.getQueryData<HonorMakan[]>(
        getHonorMakansQueryKey(),
      );

      const honorMakans = Array.isArray(newHonorMakan)
        ? newHonorMakan
        : [newHonorMakan];

      const optimisticHonorMakans: HonorMakan[] = honorMakans.map(
        (honorMakan) => ({
          id: `temp-${crypto.randomUUID()}`,
          ...honorMakan,
        }),
      );

      queryClient.setQueryData<HonorMakan[]>(
        getHonorMakansQueryKey(),
        (old = []) => [...optimisticHonorMakans, ...old],
      );

      return {
        previousHonorMakans,
      };
    },

    onError: (error, variables, onMutateResult, context) => {
      queryClient.setQueryData(
        getHonorMakansQueryKey(),
        onMutateResult?.previousHonorMakans,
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
        queryKey: getHonorMakansQueryKey(),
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
