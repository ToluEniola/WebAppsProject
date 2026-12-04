import { NextResponse } from 'next/server';
import pb from '@/lib/pocketbase';

// GET /api/products/abc123 → one laptop
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const record = await pb.collection('laptops').getOne(id);
    return NextResponse.json(record);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }
}

// PUT /api/products/abc123 → update a laptop
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const data = await request.json();
    const record = await pb.collection('laptops').update(id, data);
    return NextResponse.json(record);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

// DELETE /api/products/abc123 → delete a laptop
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await pb.collection('laptops').delete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}