import { MutationConfig, queryClient } from "@/lib/query-client";
import { importTranslokFromGoogleSheet } from "@/services/apiTranslok";
import { Translok } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { getTransloksQueryKey } from "./useTransloks";

type UseCreateTranslokWithLinkParams = {
  mutationConfig?: MutationConfig<typeof importTranslokFromGoogleSheet>;
};

export const useCreateTranslokWithLink = (
  params: UseCreateTranslokWithLinkParams = {},
) => {
  return useMutation({
    mutationFn: importTranslokFromGoogleSheet,
    ...params.mutationConfig,

    onMutate: async (newTranslok) => {
      await queryClient.cancelQueries({ queryKey: getTransloksQueryKey() });

      const previousTransloks = queryClient.getQueryData<Translok[]>(
        getTransloksQueryKey(),
      );

      const transloks = Array.isArray(newTranslok)
        ? newTranslok
        : [newTranslok];

      const optimisticTransloks: Translok[] = transloks.map((translok) => ({
        id: `temp-${crypto.randomUUID()}`,
        ...translok,
      }));

      queryClient.setQueryData<Translok[]>(
        getTransloksQueryKey(),
        (old = []) => [...optimisticTransloks, ...old],
      );

      return {
        previousTransloks,
      };
    },

    onError: (error, variables, onMutateResult, context) => {
      queryClient.setQueryData(
        getTransloksQueryKey(),
        onMutateResult?.previousTransloks,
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
        queryKey: getTransloksQueryKey(),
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
