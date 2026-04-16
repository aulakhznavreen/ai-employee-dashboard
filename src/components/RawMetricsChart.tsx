import { Line } from "react-chartjs-2";
import { motion } from "framer-motion";

const RawMetricsChart = ({ data }: any) => {
  if (!data.length) {
    return <div className="glass p-6 mt-6">No data</div>;
  }

  const chartData = {
    labels: data.map((d: any) => d.month),
    datasets: [
      {
        label: "Delivery",
        data: data.map((d: any) => d.delivery),
        borderColor: "#fff",
      },
      {
        label: "Quality",
        data: data.map((d: any) => d.quality),
        borderColor: "#3b82f6",
      },
      {
        label: "Outcome",
        data: data.map((d: any) => d.outcome),
        borderColor: "#22c55e",
      },
    ],
  };

  return (
    <motion.div
      className="glass p-6 mt-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2 className="text-xl mb-4">Metrics</h2>
      <Line data={chartData} />
    </motion.div>
  );
};

export default RawMetricsChart;