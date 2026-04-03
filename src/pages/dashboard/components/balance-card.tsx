import { Card } from "../../../components/ui/card";
import { useBankStore } from "../../../store/bank.store";
import { useState } from "react";

export function BalanceCard() {
  const balance = useBankStore((s) => s.balance);
  const [showBalance, setShowBalance] = useState(false);

  const [integerPart, decimalPart] = balance.toFixed(2).split(".");

  return (
    <Card className="relative overflow-hidden rounded-md min-h-32 w-full bg-white shadow-md p-6">
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <p className="text-sm text-gray-500">Saldo disponível</p>
          <h2
            className={`text-4xl font-bold tracking-tight ${showBalance
              ? balance < 0
                ? "text-red-500"
                : "text-gray-900"
              : "text-gray-400"
              } flex items-start`}
          >
            {showBalance ? (
              <div className="flex items-start">
                <span className="text-5xl">{integerPart}</span>
                <span className="text-2xl -mt-2 ml-1">,{decimalPart}</span>
              </div>
            ) : (
              "•••••"
            )}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setShowBalance(!showBalance)}
          className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition select-none"
        >
          {showBalance ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9-5-9-7s4-7 9-7c1.7 0 3.28.45 4.625 1.225M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3l18 18"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
          )}
        </button>
      </div>
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-violet-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
    </Card>
  );
}