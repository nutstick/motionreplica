import { NextResponse } from 'next/server';
import { blueprintCards } from '../../../lib/blueprints';

export const dynamic = 'force-static';

export function GET() {
  return NextResponse.json({ blueprints: blueprintCards });
}
