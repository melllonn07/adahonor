import { useMutation } from "@tanstack/react-query";
import { MutationConfig, queryClient } from "@/lib/query-client";
import { deleteGajitukin } from "@/services/apiGajiPokok";
import { getGajiPokoksQueryKey } from "./useGajiPokoks";
import { GajiPokok } from "@/types";

type UseDeleteGajiPokokParams = {
  mutationConfig?: MutationConfig<typeof deleteGajitukin>;
};

export const useDeleteGajiPokok = (params: UseDeleteGajiPokokParams = {}) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: deleteGajitukin,

    onMutate: async (employeeId) => {
      await queryClient.cancelQueries({ queryKey: getGajiPokoksQueryKey() });
      const previousEmployees = queryClient.getQueryData<GajiPokok[]>(
        getGajiPokoksQueryKey(),
      );
      queryClient.setQueryData<GajiPokok[]>(
        getGajiPokoksQueryKey(),
        (old = []) => old.filter((employee) => employee.id !== employeeId),
      );

      return { previousEmployees };
    },

    onError: (error, variables, onMutateResult, context) => {
      queryClient.setQueryData(
        getGajiPokoksQueryKey(),
        onMutateResult?.previousEmployees,
      );
      params.mutationConfig?.onError?.(
        error,
        variables,
        onMutateResult,
        context,
      );
    },

    onSuccess: (data, variables, onMutateResult, context) => {
      params.mutationConfig?.onSuccess?.(
        data,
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
