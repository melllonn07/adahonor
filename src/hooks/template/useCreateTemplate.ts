import { MutationConfig, queryClient } from "@/lib/query-client";
import { useMutation } from "@tanstack/react-query";
import { createTemplate } from "@/services/apiTemplate";
import { getTemplatesQueryKey } from "./useTemplates";

type UseCreateTemplateParams = {
  mutationConfig?: MutationConfig<typeof createTemplate>;
};

export const useCreateTemplate = (params: UseCreateTemplateParams = {}) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: createTemplate,
    onSuccess: (data, variables, onMutateConfig, context) => {
      queryClient.invalidateQueries({ queryKey: getTemplatesQueryKey() });
      params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateConfig,
        context,
      );
    },
  });
};
