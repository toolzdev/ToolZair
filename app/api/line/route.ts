import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { service, airCount, btu, date, time, name, phone, address, note } = body;

    const serviceMap: Record<string, string> = {
      clean: 'ล้างแอร์',
      install: 'ติดตั้งแอร์',
      repair: 'ซ่อมแซม / ตรวจเช็ก',
    };

    const messageText = `🔔 มีการจองบริการใหม่!\n` +
      `-------------------------------\n` +
      `📌 บริการ: ${serviceMap[service] || service}\n` +
      `🔢 จำนวน: ${airCount} เครื่อง (${btu} BTU)\n` +
      `📅 วันที่: ${date}\n` +
      `⏰ เวลา: ${time} น.\n` +
      `-------------------------------\n` +
      `👤 ชื่อผู้จอง: ${name}\n` +
      `📞 เบอร์โทร: ${phone}\n` +
      `📍 ที่อยู่: ${address}\n` +
      `📝 หมายเหตุ: ${note || '-'}`;

    const response = await fetch('https://api.line.me/v2/bot/message/push', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        to: process.env.LINE_ADMIN_USER_ID,
        messages: [{ type: 'text', text: messageText }],
      }),
    });

    const resData = await response.json();

    if (!response.ok) {
      console.error('LINE API Error:', resData);
      return NextResponse.json({ success: false, error: resData }, { status: response.status });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Server Error:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}