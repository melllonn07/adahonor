import { MutationConfig, queryClient } from "@/lib/query-client";
import { useMutation } from "@tanstack/react-query";
import { createTemplate } from "@/services/apiTemplate";
import { getTemplatesQueryKey } from "./useTemplates";
import { getTemplateQueryKey } from "./useTemplate";

type UseCreateTemplateParams = {
  mutationConfig?: MutationConfig<typeof createTemplate>;
};

export const useCreateTemplate = (params: UseCreateTemplateParams = {}) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: createTemplate,
    onSuccess: async (data, variables, onMutateConfig, context) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: getTemplatesQueryKey(),
        }),
        queryClient.invalidateQueries({
          queryKey: getTemplateQueryKey(variables.slug),
        }),
      ]);
      await params.mutationConfig?.onSuccess?.(
        data,
        variables,
        onMutateConfig,
        context,
      );
    },
  });
};
