import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const SummaryChart = ({ income, expense }) => {
  const data = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: ["#22c55e", "#ef4444"], // tailwind green & red
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="w-48 mx-auto mt-4">
      <Doughnut data={data} />
    </div>
  );
};

export default SummaryChart;
