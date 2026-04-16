import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { generateInsight } from "../utils/aiEngine";
import { motion } from "framer-motion";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const ChartCard = ({ data }: any) => {
  if (!data.length) {
    return (
      <div className="glass p-6">
        No data yet
      </div>
    );
  }

  const { scores } = generateInsight(data);

  const chartData = {
    labels: data.map((d: any) => d.month),
    datasets: [
      {
        label: "Performance",
        data: scores,
        borderColor: "#fff",
        tension: 0.4,
        pointRadius: 4,
      },
    ],
  };

  return (
    <motion.div
      className="glass p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
    >
      <h2 className="text-xl mb-4">Performance Trend</h2>
      <Line data={chartData} />
    </motion.div>
  );
};

export default ChartCard;