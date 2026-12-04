import { NextResponse } from "next/server";
import { executeQuery } from "@/lib/db";

export async function GET() {
  try {
    const data = await executeQuery<{ movie_name: string; opening: number }>(
      "SELECT movie_name, opening FROM `topopening` ORDER BY opening DESC LIMIT 10;"
    );
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Error fetching graph02" }, { status: 500 });
  }
}