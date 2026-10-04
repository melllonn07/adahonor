import { MutationConfig, queryClient } from "@/lib/query-client";
import { importGajiPokokFromGoogleSheet } from "@/services/apiGajiPokok";
import { GajiPokok } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { getGajiPokoksQueryKey } from "./useGajiPokoks";

type UseCreateGajiPokokWithLinkParams = {
  mutationConfig?: MutationConfig<typeof importGajiPokokFromGoogleSheet>;
};

export const useCreateGajiPokokWithLink = (
  params: UseCreateGajiPokokWithLinkParams = {},
) => {
  return useMutation({
    mutationFn: importGajiPokokFromGoogleSheet,
    ...params.mutationConfig,

    onMutate: async (newGajiPokok) => {
      await queryClient.cancelQueries({ queryKey: getGajiPokoksQueryKey() });

      const previousGajiPokoks = queryClient.getQueryData<GajiPokok[]>(
        getGajiPokoksQueryKey(),
      );

      const gajiPokoks = Array.isArray(newGajiPokok)
        ? newGajiPokok
        : [newGajiPokok];

      const optimisticGajiPokoks: GajiPokok[] = gajiPokoks.map((gajiPokok) => ({
        id: `temp-${crypto.randomUUID()}`,
        ...gajiPokok,
      }));

      queryClient.setQueryData<GajiPokok[]>(
        getGajiPokoksQueryKey(),
        (old = []) => [...optimisticGajiPokoks, ...old],
      );

      return {
        previousGajiPokoks,
      };
    },

    onError: (error, variables, onMutateResult, context) => {
      queryClient.setQueryData(
        getGajiPokoksQueryKey(),
        onMutateResult?.previousGajiPokoks,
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
        queryKey: getGajiPokoksQueryKey(),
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
