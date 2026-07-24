const DOMAIN = process.env.ALLOWED_EMAIL_DOMAIN || 'cs.du.ac.in';

export function getEmailDomain() {
  return DOMAIN;
}

export function isUniversityEmail(email) {
  return email.toLowerCase().endsWith(`@${DOMAIN}`);
}
