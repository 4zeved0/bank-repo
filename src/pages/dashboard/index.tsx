import { BalanceCard } from "./components/balance-card";
import { TransactionsList } from "./components/transactions-list";
import { TransferForm } from "./components/transfer-form";
import { FakeCard } from "./components/fake-card";
import { ExpensesChart } from "./components/expenses-chart";
import { NotificationIcon } from "../../components/ui/notification-icon";
import { UserAvatarMenu } from "./components/user-avatar-menu";

import { QuickActions } from "./components/quick-actions";
import { InvoiceCard } from "./components/invoice-card";
import { SummaryCard } from "./components/summary-card";
import { NewsList } from "./components/news-list";
import { ExtraSection } from "./components/extra-section";
import { Footer } from "./components/footer";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-gray-100 to-gray-200 text-gray-900">
      <div className="max-w-7xl mx-auto space-y-8 p-3">

        <div className="flex items sm:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-sm text-gray-500">
              Gerencie suas finanças com <span className="text-(--primary)">MarkBank</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <NotificationIcon />
            <UserAvatarMenu />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <BalanceCard />
          <InvoiceCard />
          <SummaryCard />
          <FakeCard />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <TransactionsList />
          <QuickActions />
          <TransferForm />
        </div>
        <ExpensesChart />
        <NewsList />
        <ExtraSection />
      </div>
      <Footer />
    </div>
  );
}