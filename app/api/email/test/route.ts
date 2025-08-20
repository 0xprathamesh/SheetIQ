import { NextResponse } from "next/server";
import {
  checkEmailHealth,
  getEmailServiceInfo,
  sendCustomEmail,
} from "@/lib/email";

export async function GET() {
  try {
    const isHealthy = await checkEmailHealth();
    const serviceInfo = getEmailServiceInfo();

    return NextResponse.json({
      healthy: isHealthy,
      serviceInfo,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Email service test error:", error);
    return NextResponse.json(
      {
        healthy: false,
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { to, subject, message } = await request.json();

    if (!to || !subject || !message) {
      return NextResponse.json(
        { error: "to, subject, and message are required" },
        { status: 400 }
      );
    }

    const result = await sendCustomEmail(
      to,
      subject,
      `<h1>Test Email</h1><p>${message}</p>`,
      `Test Email\n\n${message}`
    );

    return NextResponse.json({
      success: result,
      messageId: result,
      error: result,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Test email sending error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
