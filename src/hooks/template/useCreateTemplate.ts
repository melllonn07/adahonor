import { MutationConfig, queryClient } from "@/lib/query-client";
import { useMutation } from "@tanstack/react-query";
import { getTemplateQueryKey } from "./useTemplate";
import { createTemplate } from "@/services/apiTemplate";

type UseCreateTemplateParams = {
  mutationConfig?: MutationConfig<typeof createTemplate>;
};

export const useCreateTemplate = (params: UseCreateTemplateParams = {}) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: createTemplate,
    onSuccess: (data, variables, onMutateConfig, context) => {
      queryClient.invalidateQueries({ queryKey: getTemplateQueryKey() });
      params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateConfig,
        context,
      );
    },
  });
};
