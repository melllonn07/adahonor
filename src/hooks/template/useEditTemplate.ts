import { MutationConfig, queryClient } from "@/lib/query-client";
import { updateTemplate } from "@/services/apiTemplate";
import { useMutation } from "@tanstack/react-query";
import { getTemplatesQueryKey } from "./useTemplates";

type UseEditTemplateParams = {
  mutationConfig?: MutationConfig<typeof updateTemplate>;
};

export const useEditTemplate = (params: UseEditTemplateParams = {}) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: updateTemplate,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: getTemplatesQueryKey() });
      params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateResult,
        context,
      );
    },
  });
};
