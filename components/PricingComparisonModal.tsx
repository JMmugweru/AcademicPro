"use client";

import { Check } from "lucide-react";
import { PricingTier } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface PricingComparisonModalProps {
  open: boolean;
  onClose: () => void;
  tiers: PricingTier[];
}

export default function PricingComparisonModal({
  open,
  onClose,
  tiers,
}: PricingComparisonModalProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-185 w-full rounded-3xl p-2">
        <DialogHeader>
          <DialogTitle className="text-2xl font-extrabold">
            Plan Comparison
          </DialogTitle>
          <DialogDescription className="text-slate-600">
            Compare features across all plans to find the best fit.
          </DialogDescription>
        </DialogHeader>

     
        <div className="mt-8 grid gap-6 md:grid-cols-2 max-h-150 w-full overflow-y-auto pr-1 pb-1.5">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`border rounded-2xl p-5 ${
                tier.recommended
                  ? "border-indigo-500 bg-indigo-50/50"
                  : "border-slate-200"
              }`}
            >
              <h3 className="text-lg font-extrabold mb-4 text-slate-900">
                {tier.name}
              </h3>

              <ul className="space-y-3">
                {tier.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
