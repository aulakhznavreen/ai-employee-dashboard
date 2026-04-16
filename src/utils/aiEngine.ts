export const clamp = (val: number) =>
  Math.max(0, Math.min(100, val));

export const calculateScore = (d: any) => {
  return Math.round(
    d.delivery * 0.4 +
    d.quality * 0.3 +
    d.outcome * 0.3
  );
};

const getConfidence = (scores: number[]) => {
  if (scores.length < 2) return "Low";

  let totalDiff = 0;

  for (let i = 1; i < scores.length; i++) {
    totalDiff += Math.abs(scores[i] - scores[i - 1]);
  }

  const avgDiff = totalDiff / (scores.length - 1);

  if (avgDiff < 5) return "High";
  if (avgDiff < 12) return "Medium";
  return "Low";
};

export const generateInsight = (data: any[]) => {
  if (!data.length) {
    return {
      scores: [],
      trend: "N/A",
      prediction: 0,
      explanation: "No data yet",
      confidence: "N/A",
      recommendation: "Add data to generate insights",
    };
  }

  const scores = data.map(calculateScore);

  const first = scores[0];
  const last = scores[scores.length - 1];

  const trend =
    last > first ? "Improving 📈" : "Declining 📉";

  const prediction = Math.round(last * 1.05);

  const latest = data[data.length - 1];

  const explanation = `
Score Breakdown:
- Delivery Speed: ${latest.delivery} (40%)
- Work Quality: ${latest.quality} (30%)
- Outcome Success: ${latest.outcome} (30%)
`;

  const confidence = getConfidence(scores);

  const recommendation =
    trend === "Improving 📈"
      ? "Consistent improvement detected. Consider leadership opportunities."
      : "Performance inconsistency detected. Recommend targeted training.";

  return {
    scores,
    trend,
    prediction,
    explanation,
    confidence,
    recommendation,
  };
};

export const getFinalSummary = (scores: number[]) => {
  if (!scores.length) return null;

  const avg =
    scores.reduce((a, b) => a + b, 0) / scores.length;

  let status = "";

  if (avg >= 85) status = "⭐ Excellent Performer";
  else if (avg >= 70) status = "👍 Strong Performer";
  else if (avg >= 50) status = "⚠️ Needs Improvement";
  else status = "🚨 At Risk";

  return {
    finalScore: Math.round(avg),
    status,
  };
};