import { useMutation } from "@tanstack/react-query";
import { getEmployeesQueryKey } from "./useEmployees";
import { MutationConfig, queryClient } from "@/lib/query-client";
import { updateEmployeeById } from "@/services/apiEmployee";
import { Employee } from "@/types";

type UseEditEmployeeParams = {
  mutationConfig?: MutationConfig<typeof updateEmployeeById>;
};

export const useEditEmployee = (params: UseEditEmployeeParams = {}) => {
  return useMutation({
    ...params.mutationConfig,
    mutationFn: updateEmployeeById,

    onMutate: async (updatedEmployee) => {
      await queryClient.cancelQueries({
        queryKey: getEmployeesQueryKey(),
      });

      const previousEmployees = queryClient.getQueryData<Employee[]>(
        getEmployeesQueryKey(),
      );

      queryClient.setQueryData<Employee[]>(getEmployeesQueryKey(), (old = []) =>
        old.map((employee) =>
          employee.id === updatedEmployee.id
            ? {
                ...employee,
                ...updatedEmployee,
              }
            : employee,
        ),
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
