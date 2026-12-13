import { NextResponse } from 'next/server';
import { sendReminder } from '@/lib/mailer';
import { passwordMatches } from '@/lib/session';

export const dynamic = 'force-dynamic';

// Called once a day by the schedule in vercel.json, which sends CRON_SECRET by itself
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || !passwordMatches(request.headers.get('authorization'), `Bearer ${secret}`)) {
    return new NextResponse(null, { status: 404 });
  }
  try {
    return NextResponse.json({ waiting: await sendReminder() });
  } catch (err) {
    console.error('Reminder not sent:', err);
    return NextResponse.json({ error: 'Reminder not sent.' }, { status: 500 });
  }
}
