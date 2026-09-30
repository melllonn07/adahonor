"use server";

import { createClient } from "@/lib/supabase/server";
import { insertEmployeeSchema } from "@/lib/validator";
import { Employee } from "@/types";
import z from "zod";

// ==============create employee
export async function createEmployee(
  newEmployee:
    | z.infer<typeof insertEmployeeSchema>
    | z.infer<typeof insertEmployeeSchema>[],
) {
  const supabase = await createClient();

  const rawEmployee = Array.isArray(newEmployee) ? newEmployee : [newEmployee];

  const { data: employees } = await supabase.from("employees").select("*");

  // check if user is duplicate by email
  const filteredData = rawEmployee.filter(
    (newEmployee) =>
      !employees?.some((employee) => newEmployee.email === employee.email),
  );

  const { data, error } = await supabase
    .from("employees")
    .insert(filteredData)
    .select();

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal menambahkan data pegawai");
  }

  return {
    success: true,
    message: `${filteredData.length} data baru ditambahkan`,
  };
}

// ==============get all employee
export async function getEmployees() {
  const supabase = await createClient();

  let { data: employees, error } = await supabase
    .from("employees")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data pegawai");
  }

  return employees;
}

// ==============get employee by id
export async function getEmployeeById(id: string) {
  const supabase = await createClient();

  let { data: employee, error } = await supabase
    .from("employees")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data pegawai");
  }

  return employee;
}

// ==============update employee by id
export async function updateEmployeeById(newData: Employee) {
  const supabase = await createClient();

  // get user old data
  const { data: employee } = await supabase
    .from("employees")
    .select("*")
    .eq("id", newData.id)
    .single();

  if (employee.email !== newData.email) {
    const { data: employees } = await supabase.from("employees").select("*");
    const isEmailExist = employees?.some(
      (employee) => employee.email === newData.email,
    );

    if (isEmailExist)
      throw new Error("Gagal merubah data, Email sudah digunakan");
  }

  const { data, error } = await supabase
    .from("employees")
    .update(newData)
    .eq("id", newData.id)
    .select();

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data pegawai");
  }

  return data;
}

// ==============delete employee by id
export async function deleteEmployee(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("employees").delete().eq("id", id);

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data pegawai");
  }

  return;
}
