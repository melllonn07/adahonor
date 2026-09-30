import { useMutation } from "@tanstack/react-query";
import { getEmployeesQueryKey } from "./useEmployees";
import { MutationConfig, queryClient } from "@/lib/query-client";
import { deleteEmployee } from "@/services/apiEmployee";
import { Employee } from "@/types";

type UseDeleteEmployeeParams = {
  mutationConfig?: MutationConfig<typeof deleteEmployee>;
};

export const useDeleteEmployee = (params: UseDeleteEmployeeParams = {}) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: deleteEmployee,

    onMutate: async (employeeId) => {
      await queryClient.cancelQueries({ queryKey: getEmployeesQueryKey() });
      const previousEmployees = queryClient.getQueryData<Employee[]>(
        getEmployeesQueryKey(),
      );
      queryClient.setQueryData<Employee[]>(getEmployeesQueryKey(), (old = []) =>
        old.filter((employee) => employee.id !== employeeId),
      );

      return { previousEmployees };
    },

    onError: (error, variables, onMutateResult, context) => {
      queryClient.setQueryData(
        getEmployeesQueryKey(),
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
        queryKey: getEmployeesQueryKey(),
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
