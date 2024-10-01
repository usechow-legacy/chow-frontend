import * as v from "valibot";

const EmailSchema = v.pipe(
  v.string("Email must be a valid email address."),
  v.trim(),
  v.email("Email must be a valid email address")
);

export const inviteAdminSchema = v.object({
  email: EmailSchema,
});
