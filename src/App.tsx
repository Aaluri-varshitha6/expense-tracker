import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseChart from "./components/ExpenseChart";

interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
}

function App() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const stored = localStorage.getItem("expenses");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense: Expense) => setExpenses((prev) => [...prev, expense]);
  const deleteExpense = (id: string) => setExpenses((prev) => prev.filter((e) => e.id !== id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 flex items-center justify-center relative overflow-hidden">
      {/* 🌈 Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-400 to-indigo-400 opacity-30 blur-3xl"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {!showDashboard ? (
        // 🏠 WELCOME SCREEN
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-white/70 backdrop-blur-lg shadow-lg rounded-2xl p-10 text-center max-w-md w-full relative z-10 border border-white/30"
        >
          {/* 💸 Floating Icons */}
          <div className="flex justify-center space-x-4 mb-4">
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl"
            >
              💰
            </motion.span>
            <motion.span
              animate={{ y: [-5, 10, -5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-4xl"
            >
              📊
            </motion.span>
            <motion.span
              animate={{ y: [5, -15, 5] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="text-4xl"
            >
              💳
            </motion.span>
          </div>

          <motion.h1
            className="text-3xl font-bold text-blue-700 mb-3"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            Welcome to Expense Tracker
          </motion.h1>

          <p className="text-gray-700 mb-6 text-sm leading-relaxed">
            Track your spending, stay on budget, and visualize your expenses effortlessly.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowDashboard(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            Get Started 🚀
          </motion.button>
        </motion.div>
      ) : (
        // 💻 DASHBOARD SCREEN
        <motion.div
          className="max-w-4xl mx-auto space-y-6 w-full relative z-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-blue-700">💰 Expense Tracker</h1>
            <button
              onClick={() => setShowDashboard(false)}
              className="text-sm bg-gray-200 px-3 py-1 rounded-md hover:bg-gray-300 transition"
            >
              ⬅ Back to Welcome
            </button>
          </div>

          <ExpenseForm onAddExpense={addExpense} />
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
          <ExpenseChart expenses={expenses} />
        </motion.div>
      )}
    </div>
  );
}

export default App;
