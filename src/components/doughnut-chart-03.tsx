"use client";

import React, { useEffect, useState } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export function DoughnutChart03() {
  const [chartData, setChartData] = useState<{
    labels: string[];
    datasets: { label: string; data: number[]; backgroundColor: string[]; borderWidth: number }[];
  }>({
    labels: [],
    datasets: [
      {
        label: "รายได้รวม ($)",
        data: [],
        backgroundColor: [
          "#3b82f6",
          "#8b5cf6",
          "#ec4899",
          "#f59e0b",
          "#10b981",
          "#6366f1",
        ],
        borderWidth: 2,
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/graph03");
      if (!res.ok) return;
      const jsonData = await res.json();
      setChartData((prev) => ({
        labels: jsonData.map((item: { distributor: string }) => item.distributor),
        datasets: [
          {
            ...prev.datasets[0],
            data: jsonData.map((item: { sum_gross: number }) => Number(item.sum_gross)),
          },
        ],
      }));
    }
    fetchData();
  }, []);

  return (
    <div className="h-[360px] w-full flex justify-center">
      <Doughnut
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                boxWidth: 14,
                padding: 12,
                font: { size: 11 },
              },
            },
            title: {
              display: true,
              text: "สัดส่วนรายได้รวมตามค่ายผู้จัดจำหน่าย (Top 6)",
              padding: { bottom: 16 },
            },
          },
        }}
      />
    </div>
  );
}