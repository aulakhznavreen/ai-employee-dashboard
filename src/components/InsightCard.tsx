import { generateInsight } from "../utils/aiEngine";
import { motion } from "framer-motion";

const InsightCard = ({ data }: any) => {
  const insight = generateInsight(data);

  return (
    <motion.div
      className="glass p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-xl mb-4">AI Insights</h2>

      <p>Trend: {insight.trend}</p>
      <p>Prediction: {insight.prediction}</p>
      <p>Confidence: {insight.confidence}</p>

      <p className="mt-3 text-gray-400 text-sm">
        {insight.explanation}
      </p>

      <p className="mt-3">{insight.recommendation}</p>
    </motion.div>
  );
};

export default InsightCard;