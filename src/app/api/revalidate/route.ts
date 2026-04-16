import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const secret = req.nextUrl.searchParams.get("secret");

    // Verify webhook secret
    if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
      return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
    }

    const { _type } = body;

    // Revalidate based on content type
    if (_type === "video") {
      revalidateTag("videos");
    } else if (_type === "siteInfo") {
      revalidateTag("siteInfo");
    } else if (_type === "headline") {
      revalidateTag("headlines");
    }

    // Always revalidate the home page
    revalidateTag("home");

    return NextResponse.json({
      message: `Revalidated: ${_type}`,
      now: Date.now(),
    });
  } catch (err) {
    return NextResponse.json(
      { message: "Error revalidating", error: String(err) },
      { status: 500 }
    );
  }
}
