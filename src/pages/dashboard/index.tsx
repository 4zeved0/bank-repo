import { useEffect, useState } from "react";
import { BalanceCard } from "./components/balance-card";
import { TransactionsList } from "./components/transactions-list";
import { TransferForm } from "./components/transfer-form";
import { FakeCard } from "./components/fake-card";
import { ExpensesChart } from "./components/expenses-chart";
import { NotificationIcon } from "../../components/ui/notification-icon";
import { UserAvatarMenu } from "./components/user-avatar-menu";

export default function Dashboard() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <div className="min-h-screen bg-linear-to-br from-gray-50 via-gray-100 to-gray-200 p-6 text-gray-900">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-sm text-gray-500">Gerencie suas finanças</p>
            </div>
            <div className="flex items-center space-x-4">
              <NotificationIcon />
              <UserAvatarMenu />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showContent ? (
              <>
                <div className="flex flex-col gap-3 md:col-span-1">
                  <BalanceCard />
                  <FakeCard />
                </div>
                <div className="md:col-span-2">
                  <TransferForm />
                </div>
              </>
            ) : (
              <>
                <div className="h-40 bg-gray-200 animate-pulse rounded-md" />
                <div className="h-40 bg-gray-200 animate-pulse rounded-md" />
                <div className="h-40 bg-gray-200 animate-pulse rounded-md" />
              </>
            )}
          </div>

          <div>
            {showContent ? (
              <ExpensesChart />
            ) : (
              <div className="h-64 bg-gray-200 animate-pulse rounded-md" />
            )}
          </div>

          <div>
            {showContent ? (
              <TransactionsList />
            ) : (
              <div className="h-96 bg-gray-200 animate-pulse rounded-md" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}