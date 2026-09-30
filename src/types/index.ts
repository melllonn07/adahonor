import { insertEmployeeSchema, insertTemplateSchema } from "@/lib/validator";
import z from "zod";

export type Employee = z.infer<typeof insertEmployeeSchema> & {
  id: string;
};

export type Template = z.infer<typeof insertTemplateSchema> & {
  id: string;
  created_at: Date;
  updated_at: Date;
};
