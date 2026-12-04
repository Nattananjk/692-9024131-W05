"use client";

import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export function BarChart02() {
  const [chartData, setChartData] = useState<{
    labels: string[];
    datasets: { label: string; data: number[]; backgroundColor: string; borderRadius: number }[];
  }>({
    labels: [],
    datasets: [{ label: "รายได้เปิดตัว (Opening)", data: [], backgroundColor: "rgba(59, 130, 246, 0.75)", borderRadius: 6 }],
  });

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/graph02");
      if (!res.ok) return;
      const jsonData = await res.json();
      setChartData({
        labels: jsonData.map((item: { movie_name: string }) =>
          item.movie_name.length > 18 ? item.movie_name.slice(0, 18) + "..." : item.movie_name
        ),
        datasets: [
          {
            label: "รายได้เปิดตัว ($)",
            data: jsonData.map((item: { opening: number }) => Number(item.opening)),
            backgroundColor: "rgba(59, 130, 246, 0.75)",
            borderRadius: 6,
          },
        ],
      });
    }
    fetchData();
  }, []);

  return (
    <Bar
      data={chartData}
      options={{
        responsive: true,
        plugins: {
          legend: { position: "top" },
          title: { display: true, text: "Top 10 ภาพยนตร์รายได้เปิดตัวสูงสุด (Opening)" },
        },
      }}
    />
  );
}