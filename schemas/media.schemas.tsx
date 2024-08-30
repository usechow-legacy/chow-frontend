import * as v from "valibot";

export const createMediaSchema = v.object({
  file: v.file("Must provide a file."),
  name: v.pipe(
    v.string("File name must be a valid string."),
    v.trim(),
    v.nonEmpty("File name cannot be empty."),
    v.minLength(2, "Name must be at least 3 characters long."),
    v.maxLength(255, "Name must be at most 255 characters long.")
  ),
  description: v.optional(
    v.pipe(
      v.string("File description must be a valid string."),
      v.trim(),
      v.nonEmpty("File name cannot be empty."),
      v.maxLength(255, "File description must be at most 255 characters long.")
    ),
    undefined
  ),
});
