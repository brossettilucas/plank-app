import { type JSX } from "react";
import type { ActionTrendsOutput } from "../../utils/types";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import Chart from 'chart.js/auto';

import { Bar } from "react-chartjs-2";
// import type { Chart } from "chart.js";

interface BarChartProps {
    trends: ActionTrendsOutput[];
}

export default function BarChart({ trends }: BarChartProps): JSX.Element {
    const labels = trends.map(obj => [obj.user_id, obj.action].join("-"));
    const data = {
        labels: labels,
        datasets: [{
            label: 'Top 3 User Actions',
            data: trends.map(el => el.count),
            backgroundColor: [
                'rgb(255, 99, 132)',
                'rgb(75, 192, 192)',
                'rgb(153, 102, 255)',
            ],
            borderWidth: 1
        }]
    };

    const options = {
        scales: { y: { beginAtZero: true } },
    };

    return (
        <div>
            <h2 style={{ textAlign: "center" }}>Bar chart of top trends</h2>
            <Bar data={data} options={options} />
        </div>
    )
}
