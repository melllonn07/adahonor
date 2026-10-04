import { MutationConfig, queryClient } from "@/lib/query-client";
import { createMakanKpa } from "@/services/apiMakanKpa";
import { MakanKpa } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { getMakanKpasQueryKey } from "./useMakanKpas";

type UseCreateMakanKpaParams = {
  mutationConfig?: MutationConfig<typeof createMakanKpa>;
};

export const useCreateMakanKpa = (params: UseCreateMakanKpaParams = {}) => {
  return useMutation({
    mutationFn: createMakanKpa,
    ...params.mutationConfig,

    onMutate: async (newMakanKpa) => {
      await queryClient.cancelQueries({ queryKey: getMakanKpasQueryKey() });

      const previousMakanKpas = queryClient.getQueryData<MakanKpa[]>(
        getMakanKpasQueryKey(),
      );

      const makanKpas = Array.isArray(newMakanKpa)
        ? newMakanKpa
        : [newMakanKpa];

      const optimisticMakanKpas: MakanKpa[] = makanKpas.map((makanKpa) => ({
        id: `temp-${crypto.randomUUID()}`,
        ...makanKpa,
      }));

      queryClient.setQueryData<MakanKpa[]>(
        getMakanKpasQueryKey(),
        (old = []) => [...optimisticMakanKpas, ...old],
      );

      return {
        previousMakanKpas,
      };
    },

    onError: (error, variables, onMutateResult, context) => {
      queryClient.setQueryData(
        getMakanKpasQueryKey(),
        onMutateResult?.previousMakanKpas,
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
        queryKey: getMakanKpasQueryKey(),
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
