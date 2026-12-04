import { NextResponse } from "next/server";
import { executeQuery } from "@/lib/db";

export async function GET() {
  try {
    const data = await executeQuery<{ distributor: string; sum_gross: number }>(
      "SELECT distributor, SUM(total_gross) AS sum_gross FROM `topopening` GROUP BY distributor ORDER BY sum_gross DESC LIMIT 6;"
    );
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Error fetching graph03" }, { status: 500 });
  }
}