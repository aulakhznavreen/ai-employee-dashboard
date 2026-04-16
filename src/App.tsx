import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ChartCard from "./components/ChartCard";
import InsightCard from "./components/InsightCard";
import RawMetricsChart from "./components/RawMetricsChart";
import {
  calculateScore,
  getFinalSummary,
  clamp,
} from "./utils/aiEngine";

function App() {
  const [employeeId, setEmployeeId] = useState("");
  const [employees, setEmployees] = useState<any>({});
  const [showSummary, setShowSummary] = useState(false);

  const [form, setForm] = useState({
    delivery: "",
    quality: "",
    outcome: "",
  });

  // 🔥 Load storage
  useEffect(() => {
    const stored = localStorage.getItem("employees");
    if (stored) setEmployees(JSON.parse(stored));
  }, []);

  // 🔥 Save storage
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // 🔒 Employee ID (numbers only)
  const handleEmployeeId = (value: string) => {
    if (/^\d*$/.test(value)) {
      setEmployeeId(value);
      setShowSummary(false);

      if (value && !employees[value]) {
        setEmployees({
          ...employees,
          [value]: {
            data: [],
            trackingPeriod: 6,
          },
        });
      }
    }
  };

  const currentEmployee = employees[employeeId] || {
    data: [],
    trackingPeriod: 6,
  };

  const isUnlocked = employeeId.length > 0;

  // 🎛 Period toggle
  const handlePeriodChange = (period: number) => {
    if (!employeeId) return;

    setEmployees({
      ...employees,
      [employeeId]: {
        data: [],
        trackingPeriod: period,
      },
    });

    setShowSummary(false);
  };

  // 🔢 Input validation
  const handleInput = (key: string, value: string) => {
    if (value === "") {
      setForm({ ...form, [key]: value });
      return;
    }

    const num = Number(value);
    if (num >= 0 && num <= 100) {
      setForm({ ...form, [key]: value });
    }
  };

  // ➕ Add data
  const handleAddData = () => {
    if (!isUnlocked) return;
    if (!form.delivery || !form.quality || !form.outcome) return;

    const newEntry = {
      month: `M${currentEmployee.data.length + 1}`,
      delivery: clamp(Number(form.delivery)),
      quality: clamp(Number(form.quality)),
      outcome: clamp(Number(form.outcome)),
    };

    let updated = [...currentEmployee.data, newEntry];

    // 🔥 rolling window
    if (updated.length > currentEmployee.trackingPeriod) {
      updated = updated.slice(1);
    }

    setEmployees({
      ...employees,
      [employeeId]: {
        ...currentEmployee,
        data: updated,
      },
    });

    setForm({
      delivery: "",
      quality: "",
      outcome: "",
    });

    setShowSummary(false);
  };

  const scores = currentEmployee.data.length
    ? currentEmployee.data.map(calculateScore)
    : [];

  const isCycleComplete =
    currentEmployee.data.length === currentEmployee.trackingPeriod;

  const summary =
    isCycleComplete && scores.length
      ? getFinalSummary(scores)
      : null;

  return (
    <div className="min-h-screen p-8">
      {/* TITLE */}
      <motion.h1
        className="text-5xl font-extrabold mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        AI Employee Performance Dashboard
      </motion.h1>

      {/* EMPLOYEE INPUT */}
      <input
        type="text"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => handleEmployeeId(e.target.value)}
        className="mb-4 px-4 py-2 bg-transparent border border-white/10 rounded-lg"
      />

      {!employeeId && (
        <p className="text-gray-400 mb-4">
          Enter Employee ID to begin
        </p>
      )}

      {employeeId && (
        <p className="text-green-400 mb-4">
          Tracking Employee #{employeeId}
        </p>
      )}

      {/* PERIOD TOGGLE */}
      {isUnlocked && (
        <div className="flex gap-4 mb-6">
          {[6, 12].map((p) => (
            <button
              key={p}
              onClick={() => handlePeriodChange(p)}
              className={`px-4 py-2 rounded-lg transition ${
                currentEmployee.trackingPeriod === p
                  ? "bg-white text-black"
                  : "bg-zinc-800 hover:bg-zinc-700"
              }`}
            >
              {p} Months
            </button>
          ))}
        </div>
      )}

      {/* INPUT PANEL */}
      <motion.div
        className="glass p-6 rounded-2xl mb-6 flex gap-4 flex-wrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {["delivery", "quality", "outcome"].map((k) => (
          <input
            key={k}
            type="number"
            disabled={!isUnlocked}
            placeholder={`${k} (0-100)`}
            value={(form as any)[k]}
            onChange={(e) => handleInput(k, e.target.value)}
            className="bg-transparent border border-white/10 px-3 py-2 rounded-lg focus:outline-none focus:border-white/30 disabled:opacity-40"
          />
        ))}

        <button
          onClick={handleAddData}
          disabled={!isUnlocked}
          className="glow-btn px-5 py-2 rounded-lg"
        >
          Add Data
        </button>
      </motion.div>

      {/* CHARTS */}
      <div className="grid md:grid-cols-2 gap-8">
        <ChartCard data={currentEmployee.data} />
        <InsightCard data={currentEmployee.data} />
      </div>

      <RawMetricsChart data={currentEmployee.data} />

      {/* READY */}
      {isCycleComplete && (
        <motion.p
          className="text-green-400 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Performance dataset complete 🚀
        </motion.p>
      )}

      {/* TOGGLE SUMMARY */}
      {isCycleComplete && (
        <button
          onClick={() => setShowSummary(!showSummary)}
          className="glow-btn mt-4 px-5 py-2 rounded-lg"
        >
          {showSummary ? "Hide Analysis" : "View Analysis"}
        </button>
      )}

      {/* SUMMARY */}
      {showSummary && summary && (
        <motion.div
          className="glass mt-6 p-6 rounded-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-xl mb-2">
            Final Performance Summary
          </h2>

          <p>Employee ID: {employeeId}</p>
          <p>Final Score: {summary.finalScore}</p>
          <p>Status: {summary.status}</p>
        </motion.div>
      )}
    </div>
  );
}

export default App;