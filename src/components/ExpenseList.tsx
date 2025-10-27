import { useState, useMemo } from "react";

interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
}

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const [filter, setFilter] = useState<string>("All");

  // ✅ Extract unique categories for the filter dropdown
  const categories = useMemo(() => {
    const unique = Array.from(new Set(expenses.map((e) => e.category)));
    return ["All", ...unique];
  }, [expenses]);

  // ✅ Filtered expenses based on selected category
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((e) => e.category === filter);

  const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

  if (expenses.length === 0) {
    return (
      <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm text-center text-gray-500">
        No expenses yet. Start adding some! 💸
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm overflow-x-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-blue-600">💰 Expense List</h2>

        {/* Category Filter */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <table className="min-w-full text-sm text-gray-700">
        <thead>
          <tr className="bg-blue-50 border-b">
            <th className="text-left py-2 px-3">Description</th>
            <th className="text-left py-2 px-3">Amount (₹)</th>
            <th className="text-left py-2 px-3">Category</th>
            <th className="text-left py-2 px-3">Date</th>
            <th className="py-2 px-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredExpenses.map((expense) => (
            <tr key={expense.id} className="border-b hover:bg-gray-50">
              <td className="py-2 px-3">{expense.description}</td>
              <td className="py-2 px-3">₹{expense.amount}</td>
              <td className="py-2 px-3">{expense.category}</td>
              <td className="py-2 px-3">{expense.date}</td>
              <td className="py-2 px-3 text-center">
                <button
                  onClick={() => onDelete(expense.id)}
                  className="text-red-500 hover:text-red-700 font-medium"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total */}
      <div className="mt-4 text-right text-lg font-semibold text-blue-700">
        Total ({filter}): ₹{total.toFixed(2)}
      </div>
    </div>
  );
}
