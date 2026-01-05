
import { motion } from "framer-motion";
import { BillingCycle } from "@/types";


interface PricingToggleProps {
  cycle: BillingCycle;
  onChange: (cycle: BillingCycle) => void;
}

const PricingToggle: React.FC<PricingToggleProps> = ({ cycle, onChange }) => {
  return (
    <div className="flex flex-col items-center gap-6 mb-16">
      <div className="relative flex items-center p-1.5 bg-slate-100 rounded-2xl w-fit">
        {/* Animated background pill */}
        <motion.div
          className="absolute h-[calc(100%-12px)] bg-white rounded-xl shadow-sm z-0"
          initial={false}
          animate={{
            x: cycle === BillingCycle.MONTHLY ? 0 : 105,
            width: cycle === BillingCycle.MONTHLY ? 100 : 90,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />

        <button
          onClick={() => onChange(BillingCycle.MONTHLY)}
          className={`relative z-10 w-25 py-2.5 text-sm font-bold transition-colors duration-200 ${
            cycle === BillingCycle.MONTHLY
              ? "text-indigo-600"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => onChange(BillingCycle.YEARLY)}
          className={`relative z-10 w-25 py-2.5 text-sm font-bold transition-colors duration-200 ${
            cycle === BillingCycle.YEARLY
              ? "text-indigo-600"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          Yearly
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2"
      >
        <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full uppercase tracking-tighter">
          Exclusive Offer
        </span>
        <span className="text-sm font-semibold text-slate-600">
          Save 20% on annual billing
        </span>
      </motion.div>
    </div>
  );
};

export default PricingToggle;
