import { Chart, type ChartTypeRegistry } from "chart.js/auto";

const generateChart = () => {
    const data = [
        { year: 2010, count: 10 },
        { year: 2011, count: 20 },
        { year: 2012, count: 15 },
        { year: 2013, count: 25 },
        { year: 2014, count: 22 },
        { year: 2015, count: 30 },
        { year: 2016, count: 28 },
    ];

    const chartElement = document.getElementById('acquisitions') as HTMLCanvasElement;
    const chartOptions = {
        type: 'bar' as keyof ChartTypeRegistry,
        data: {
            labels: data.map(row => row.year),
            datasets: [
                {
                    label: 'Acquisitions by year',
                    data: data.map(row => row.count)
                }
            ]
        }
    };

    return new Chart(chartElement, chartOptions);
}

export default generateChart;