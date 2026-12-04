import { NextResponse } from "next/server";
import { executeQuery } from "@/lib/db";

export async function GET() {
  try {
    const data = await executeQuery<{ movie_name: string; theaters: number }>(
      "SELECT movie_name, theaters FROM `topopening` ORDER BY theaters DESC LIMIT 10;"
    );
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Error fetching graph04" }, { status: 500 });
  }
}