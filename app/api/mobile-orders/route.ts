import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/sendEmail";

export async function POST(request: Request) {
  try {
    const orderData = await request.json();
    
    const success = await sendEmail({
      name: orderData.name,
      email: orderData.email,
      mobile: orderData.mobile,
      address: orderData.address,
      pincode: orderData.pincode,
      cart: orderData.cart,
    });

    return NextResponse.json({ success }, { status: success ? 200 : 500 });
  } catch {    
      return NextResponse.json({ success: false }, { status: 500 });
    }
}