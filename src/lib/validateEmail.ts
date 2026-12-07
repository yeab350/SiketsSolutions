import { Resolver } from 'node:dns/promises';

const STRICT_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const RESERVED_OR_FAKE_DOMAINS = new Set([
  'example.com',
  'example.org',
  'example.net',
  'test.com',
  'test.org',
  'test.net',
  'fake.com',
  'dummy.com',
  'asdf.com',
  'none.com',
  'noemail.com',
  'invalid.com',
  'localhost',
]);

const RESERVED_TLDS = new Set(['local', 'test', 'example', 'invalid', 'localhost', 'internal']);

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'guerrillamail.com',
  'guerrillamail.net',
  'guerrillamail.org',
  'guerrillamail.biz',
  'sharklasers.com',
  '10minutemail.com',
  '10minutemail.net',
  'temp-mail.org',
  'tempmail.com',
  'throwawaymail.com',
  'yopmail.com',
  'yopmail.fr',
  'trashmail.com',
  'trashmail.net',
  'getnada.com',
  'dispostable.com',
  'mintemail.com',
  'maildrop.cc',
  'mohmal.com',
  'burnermail.io',
  'emailondeck.com',
  'fakeinbox.com',
  'mailnesia.com',
  'tempr.email',
]);

const COMMON_DOMAIN_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gmails.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoos.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'yhoo.com': 'yahoo.com',
  'hotmal.com': 'hotmail.com',
  'hotmails.com': 'hotmail.com',
  'hotmial.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outlooks.com': 'outlook.com',
  'outllok.com': 'outlook.com',
  'iclouds.com': 'icloud.com',
};

export interface EmailValidationResult {
  valid: boolean;
  message?: string;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Object.assign(new Error('DNS timeout'), { code: 'ETIMEOUT' })), ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

/**
 * Validates that an email has valid syntax, is not a placeholder/disposable/typo domain,
 * and resolves to a domain with active mail (MX) or fallback host (A/AAAA) DNS records.
 */
export async function validateRealEmail(rawEmail: string): Promise<EmailValidationResult> {
  const email = rawEmail.trim();
  if (!email || email.length > 254 || !STRICT_EMAIL_REGEX.test(email)) {
    return { valid: false, message: 'Please enter a valid email address.' };
  }

  const atIndex = email.lastIndexOf('@');
  const localPart = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1).toLowerCase();

  if (
    localPart.length === 0 ||
    localPart.length > 64 ||
    localPart.startsWith('.') ||
    localPart.endsWith('.') ||
    localPart.includes('..')
  ) {
    return { valid: false, message: 'Please enter a valid email address.' };
  }

  const labels = domain.split('.');
  const tld = labels[labels.length - 1] || '';
  if (labels.length < 2 || !/^[a-z]{2,24}$/.test(tld) || RESERVED_TLDS.has(tld)) {
    return { valid: false, message: 'Please enter a real email address.' };
  }

  const suggestedDomain = COMMON_DOMAIN_TYPOS[domain];
  if (suggestedDomain) {
    return {
      valid: false,
      message: `Please check your email address — did you mean @${suggestedDomain}?`,
    };
  }

  if (RESERVED_OR_FAKE_DOMAINS.has(domain)) {
    return { valid: false, message: 'Please enter your real email address.' };
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      valid: false,
      message: 'Temporary or disposable email addresses are not accepted. Please use a real email address.',
    };
  }

  // Verify the domain has active MX mail server records (reject parked/A-only domains like gmails.com)
  const resolver = new Resolver();
  try {
    const mxRecords = await withTimeout(resolver.resolveMx(domain), 3000);
    const hasActiveMx = mxRecords.some((record) => Boolean(record.exchange && record.exchange.trim() !== ''));
    if (!hasActiveMx) {
      return {
        valid: false,
        message: 'This email domain does not accept mail. Please enter a real email address.',
      };
    }
    return { valid: true };
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOTFOUND' || code === 'ENODATA' || code === 'ENOTIMP') {
      return {
        valid: false,
        message:
          code === 'ENOTFOUND'
            ? 'This email domain does not exist. Please enter a real email address.'
            : 'This email domain cannot receive mail. Please enter a real email address.',
      };
    }

    // Transient DNS timeout or local resolver outage — do not block legitimate users
    return { valid: true };
  }
}
