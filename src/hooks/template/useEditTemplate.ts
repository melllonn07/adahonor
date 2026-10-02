import { MutationConfig, queryClient } from "@/lib/query-client";
import { updateTemplate } from "@/services/apiTemplate";
import { useMutation } from "@tanstack/react-query";
import { getTemplateQueryKey } from "./useTemplate";

type UseEditTemplateParams = {
  mutationConfig?: MutationConfig<typeof updateTemplate>;
  slug: string;
};

export const useEditTemplate = (params: UseEditTemplateParams) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: updateTemplate,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({
        queryKey: getTemplateQueryKey(params.slug),
      });
      params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateResult,
        context,
      );
    },
  });
};
