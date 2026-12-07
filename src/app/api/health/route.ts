import { NextResponse } from 'next/server';

export async function GET() {
  const emailConfigured = Boolean(
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim()
  );

  return NextResponse.json({
    ok: true,
    provider: 'web3forms',
    emailConfigured,
  });
}
