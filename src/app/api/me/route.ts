import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import mongoose from 'mongoose';
import { verifyToken } from '@/lib/user';

interface JwtUser {
  userId: string;
  fullName: string;
  email: string;
}

export async function GET(req: Request) {
  try {
    await connectDB();

    const token = req.headers.get('cookie')?.split('token=')[1]?.split(';')[0];
    if (!token) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    const decoded = (await verifyToken(token)) as JwtUser | null;
    if (!decoded) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    const userId = decoded.userId;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return NextResponse.json(
        { user: null, error: 'Invalid user ID' },
        { status: 400 }
      );
    }

    const user = await User.findById(userId).select('_id fullName email');
    console.log('user', user);

    if (!user) {
      return NextResponse.json({ user: null }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Error in /api/current-user:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
