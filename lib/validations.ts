import { z } from "zod";
import { TYPES } from "./utils";
const password = z.string().min(6,"Password must be at least 6 characters").regex(/[A-Z]/,"Password must contain an uppercase letter").regex(/[a-z]/,"Password must contain a lowercase letter");
export const registerSchema = z.object({ name:z.string().trim().min(2,"Name is required"), email:z.string().email("Enter a valid email"), image:z.string().url("Enter a valid photo URL").optional().or(z.literal("")), password });
export const loginSchema = z.object({ email:z.string().email("Enter a valid email"), password:z.string().min(1,"Password is required") });
export const eventSchema = z.object({
  title:z.string().trim().min(3,"Title must be at least 3 characters").max(120),
  description:z.string().trim().min(10,"Description must be at least 10 characters").max(3000),
  type:z.enum([...TYPES],{required_error:"Select an event type",invalid_type_error:"Select an event type"}),
  thumbnail:z.string().url("Enter a valid image URL"),
  location:z.string().trim().min(2,"Location is required"),
  date:z.string().min(1,"Pick a date & time").refine(v=>new Date(v)>new Date(),{message:"Event date must be in the future"}),
});
export const profileSchema = z.object({ name:z.string().trim().min(2,"Name is required at least 2 characters"), image:z.string().url("Enter a valid image URL").optional().or(z.literal("")) });
export type RegisterInput=z.infer<typeof registerSchema>; export type LoginInput=z.infer<typeof loginSchema>; export type EventInput=z.infer<typeof eventSchema>; export type ProfileInput=z.infer<typeof profileSchema>;
