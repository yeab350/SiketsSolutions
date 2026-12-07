import { NextRequest, NextResponse } from 'next/server';
import { validateRealEmail } from '@/lib/validateEmail';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, message: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429 }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { success: false, message: 'Invalid JSON request body.' },
        { status: 400 }
      );
    }

    // Honeypot check — block bots before consuming Web3Forms quota
    if (body.botcheck) {
      return NextResponse.json(
        { success: false, message: 'Invalid submission.' },
        { status: 400 }
      );
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { success: false, message: 'Please enter your name (2–120 characters).' },
        { status: 400 }
      );
    }

    const emailCheck = await validateRealEmail(email);
    if (!emailCheck.valid) {
      return NextResponse.json(
        {
          success: false,
          code: 'INVALID_EMAIL',
          message: emailCheck.message || 'Please enter a real email address.',
        },
        { status: 400 }
      );
    }

    if (phone.length > 40) {
      return NextResponse.json(
        { success: false, message: 'Phone number is too long.' },
        { status: 400 }
      );
    }

    if (message.length < 5 || message.length > 5000) {
      return NextResponse.json(
        { success: false, message: 'Please enter a message (5–5000 characters).' },
        { status: 400 }
      );
    }

    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

    if (!accessKey) {
      return NextResponse.json(
        {
          success: false,
          code: 'NOT_CONFIGURED',
          message: 'Contact form email service is not configured yet.',
        },
        { status: 503 }
      );
    }

    // Web3Forms' free plan blocks server-side IPs (403) and requires client-side submission.
    // We validate, rate-limit, and check the honeypot here, then hand off the public form key.
    return NextResponse.json({
      success: true,
      accessKey,
    });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error.' },
      { status: 500 }
    );
  }
}
