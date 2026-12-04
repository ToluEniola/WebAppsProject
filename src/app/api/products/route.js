import { NextResponse } from 'next/server';
import pb from '@/lib/pocketbase';

// GET /api/products → list all laptops
export async function GET() {
  try {
    const records = await pb.collection('laptops').getFullList();
    return NextResponse.json(records);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/products → add a laptop
export async function POST(request) {
  try {
    const data = await request.json();
    const record = await pb.collection('laptops').create(data);
    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}