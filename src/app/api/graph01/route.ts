import { NextResponse } from "next/server";
import { executeQuery } from "@/lib/db";

export async function GET() {
  try {
    const products = await executeQuery<{ release_year: number; sum_total_gross: string }>(
      "SELECT year(release_date) release_year, sum(total_gross) sum_total_gross FROM `topopening` GROUP BY year(release_date) ORDER BY year(release_date);"
    );
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching products" },
      { status: 500 }
    );
  }
}