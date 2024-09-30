import * as v from "valibot";

const EmailSchema = v.pipe(
  v.string("Email must be a valid email address."),
  v.trim(),
  v.email("Email must be a valid email address")
);

export const inviteAdminSchema = v.object({
  project: v.pipe(v.string("Project must be a valid string."), v.trim(), v.nonEmpty("Project is required.")),
  email: EmailSchema,
});
