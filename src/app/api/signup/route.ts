import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import User from '@/models/User';
import { generateToken } from '@/lib/user';
import { connectDB } from '@/lib/db';

export async function POST(req: Request) {
  try {
    await connectDB();

    const { fullName, email, password } = await req.json();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { msg: 'Email already exists' },
        { status: 400 }
      );
    }
    if (password < 6) {
      return NextResponse.json({
        message: 'Please inter at least 6 chratcure',
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    const token = await generateToken({
      userId: newUser._id.toString(),
      name: newUser.fullName,
      email: newUser.email,
    });

    const response = NextResponse.json(
      {
        msg: 'Signup successful',
        user: {
          id: newUser._id,
          name: newUser.fullName,
          email: newUser.email,
        },
      },
      { status: 201 }
    );

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error(
      'Signup error details:',
      error instanceof Error ? error.message : error
    );
    return NextResponse.json({ msg: 'Internal server error' }, { status: 500 });
  }
}
