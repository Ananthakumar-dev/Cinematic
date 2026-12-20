import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from "@/lib/common";
import * as z from "zod";

const citySchema = z.object({
  name: z
    .string()
    .min(4, "Name must be at least 4 characters.")
    .max(32, "Name must be at most 32 characters."),
  slug: z.string(),
  state: z.string(),
  country: z.string(),
  icon: z.custom<File>((val) => val instanceof File, {
    message: "Please upload a file"
  }).refine((file) => file.size <= MAX_FILE_SIZE, {
    message: `File must be at most ${MAX_FILE_SIZE / 1024 / 1024}MB`
  }).refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
    message: `Only ${ACCEPTED_IMAGE_TYPES.join(", ")} images are allowed.`
  })
});

export type CityFormInput = z.infer<typeof citySchema>;

export default citySchema;