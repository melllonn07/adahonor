import {
  insertGajiPokokSchema,
  insertHonorMakanSchema,
  insertMakanKpaSchema,
  insertNotificationSchema,
  insertTemplateSchema,
  insertTranslokSchema,
} from "@/lib/validator";
import z from "zod";

export type GajiPokok = z.infer<typeof insertGajiPokokSchema> & {
  id: string;
};

export type Template = z.infer<typeof insertTemplateSchema> & {
  id: string;
  created_at: Date;
  updated_at: Date;
};

export type Translok = z.infer<typeof insertTranslokSchema> & {
  id: string;
};

export type MakanKpa = z.infer<typeof insertMakanKpaSchema> & {
  id: string;
};

export type HonorMakan = z.infer<typeof insertHonorMakanSchema> & {
  id: string;
};

export type Notification = z.infer<typeof insertNotificationSchema> & {
  id: string;
};
