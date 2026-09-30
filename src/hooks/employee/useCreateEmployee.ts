import { MutationConfig, queryClient } from "@/lib/query-client";
import { createEmployee } from "@/services/apiEmployee";
import { useMutation } from "@tanstack/react-query";
import { getEmployeesQueryKey } from "./useEmployees";
import { Employee } from "@/types";

type UseCreateEmployeeParams = {
  mutationConfig?: MutationConfig<typeof createEmployee>;
};

export const useCreateEmployee = (params: UseCreateEmployeeParams = {}) => {
  return useMutation({
    mutationFn: createEmployee,
    ...params.mutationConfig,

    onMutate: async (newEmployee) => {
      await queryClient.cancelQueries({ queryKey: getEmployeesQueryKey() });

      const previousEmployees = queryClient.getQueryData<Employee[]>(
        getEmployeesQueryKey(),
      );

      const employees = Array.isArray(newEmployee)
        ? newEmployee
        : [newEmployee];

      const optimisticEmployees: Employee[] = employees.map((employee) => ({
        id: `temp-${crypto.randomUUID()}`,
        ...employee,
      }));

      queryClient.setQueryData<Employee[]>(
        getEmployeesQueryKey(),
        (old = []) => [...optimisticEmployees, ...old],
      );

      return {
        previousEmployees,
      };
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
