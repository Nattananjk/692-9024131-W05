import Link from "next/link";
import { LineChart01 } from "@/components/line-chart-01";
import { BarChart02 } from "@/components/bar-chart-02";
import { DoughnutChart03 } from "@/components/doughnut-chart-03";
import { HorizontalBar04 } from "@/components/horizontal-bar-04";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Card */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Movie Box Office Analytics Dashboard
            </h1>
            <p className="text-blue-100 text-sm mt-1">
              วิเคราะห์ข้อมูลรายได้และสถิติภาพยนตร์จากฐานข้อมูล Top Opening (4 Charts)
            </p>
          </div>
          <Link
            href="/"
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-medium text-white transition text-center"
          >
            ← กลับหน้าจัดการ Tags
          </Link>
        </div>

        {/* Grid 2x2 แสดงกราฟทั้ง 4 ตัว */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* กราฟที่ 1: Line Chart */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              1. แนวโน้มรายได้รวมรายปี
            </h2>
            <LineChart01 />
          </div>

          {/* กราฟที่ 2: Bar Chart */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              2. อันดับรายได้เปิดตัวสูงสุด
            </h2>
            <BarChart02 />
          </div>

          {/* กราฟที่ 3: Doughnut Chart */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              3. ส่วนแบ่งรายได้ตามค่ายหนัง
            </h2>
            <DoughnutChart03 />
          </div>

          {/* กราฟที่ 4: Horizontal Bar Chart */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              4. อันดับจำนวนโรงฉายสูงสุด
            </h2>
            <HorizontalBar04 />
          </div>
        </div>
      </div>
    </main>
  );
}