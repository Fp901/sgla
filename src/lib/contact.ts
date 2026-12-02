/**
 * Contact form schema and validation.
 * Shared by the browser (inline feedback) and the API route (authoritative check).
 * No dependencies so it stays tiny on the client.
 */

export const contactFields = ['name', 'business', 'email', 'phone', 'role', 'message'] as const;
export type ContactField = (typeof contactFields)[number];

export type ContactPayload = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const limits = {
  name: 120,
  business: 160,
  email: 254,
  phone: 40,
  role: 40,
  message: 4000,
} as const satisfies Record<ContactField, number>;

/** Options for the "I am…" select. The chosen label is what reaches the CRM. */
export const roles = ['A business owner', 'A broker or adviser', 'Other'] as const;

/** Pragmatic email check: something@something.tld, no spaces. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Lenient: any format people actually type, as long as it has enough digits to dial. */
const PHONE_MIN_DIGITS = 6;

export function validateContact(data: Partial<Record<ContactField, unknown>>): {
  values: ContactPayload;
  errors: ContactErrors;
} {
  const values = Object.fromEntries(
    contactFields.map((key) => [key, typeof data[key] === 'string' ? data[key].trim() : '']),
  ) as ContactPayload;

  const errors: ContactErrors = {};

  if (!values.name) errors.name = 'Please add your name.';
  else if (values.name.length > limits.name) errors.name = 'That name is a little long.';

  if (!values.business) errors.business = 'Please add your company or firm.';
  else if (values.business.length > limits.business)
    errors.business = 'That name is a little long.';

  if (!values.email) errors.email = 'Please add your email so I can reply.';
  else if (values.email.length > limits.email || !EMAIL_RE.test(values.email))
    errors.email = "That email address doesn't look right.";

  // Optional, but if given it should be something I can call.
  if (
    values.phone &&
    (values.phone.length > limits.phone ||
      values.phone.replace(/\D/g, '').length < PHONE_MIN_DIGITS)
  )
    errors.phone = "That phone number doesn't look right.";

  if (!values.role) errors.role = 'Please choose one.';
  else if (!(roles as readonly string[]).includes(values.role))
    errors.role = 'Please choose one of the options.';

  if (!values.message) errors.message = 'Please tell me a little about the business or opportunity.';
  else if (values.message.length > limits.message)
    errors.message = `Please keep this under ${limits.message} characters.`;

  return { values, errors };
}
