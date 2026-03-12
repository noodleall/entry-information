import { NextResponse } from 'next/server';

export async function GET(req: Request, { params }: { params: { username: string } }) {
  const { username } = params;
  try {
    const res = await fetch(`https://playentry.org/api/getUserByUsername/${username}`, { cache: 'no-store' });
    if (!res.ok) return NextResponse.json({ error: '유저를 찾을 수 없습니다.' }, { status: 404 });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: '서버 에러' }, { status: 500 });
  }
}