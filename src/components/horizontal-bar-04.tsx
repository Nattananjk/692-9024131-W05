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

export function HorizontalBar04() {
  const [chartData, setChartData] = useState<{
    labels: string[];
    datasets: { label: string; data: number[]; backgroundColor: string; borderRadius: number }[];
  }>({
    labels: [],
    datasets: [{ label: "จำนวนโรงฉาย", data: [], backgroundColor: "rgba(16, 185, 129, 0.75)", borderRadius: 6 }],
  });

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/graph04");
      if (!res.ok) return;
      const jsonData = await res.json();
      setChartData({
        labels: jsonData.map((item: { movie_name: string }) =>
          item.movie_name.length > 20 ? item.movie_name.slice(0, 20) + "..." : item.movie_name
        ),
        datasets: [
          {
            label: "จำนวนโรงฉาย (โรง)",
            data: jsonData.map((item: { theaters: number }) => Number(item.theaters)),
            backgroundColor: "rgba(16, 185, 129, 0.75)",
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
        indexAxis: "y" as const,
        responsive: true,
        plugins: {
          legend: { position: "top" },
          title: { display: true, text: "Top 10 ภาพยนตร์ที่มีจำนวนโรงฉายมากที่สุด (Theaters)" },
        },
      }}
    />
  );
}