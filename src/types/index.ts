import { insertGajiPokokSchema, insertTemplateSchema } from "@/lib/validator";
import z from "zod";

export type GajiPokok = z.infer<typeof insertGajiPokokSchema> & {
  id: string;
};

export type Template = z.infer<typeof insertTemplateSchema> & {
  id: string;
  created_at: Date;
  updated_at: Date;
};
