import { BalanceCard } from "./components/balance-card";
import { TransactionsList } from "./components/transactions-list";
import { TransferForm } from "./components/transfer-form";
import { FakeCard } from "./components/fake-card";
import { ExpensesChart } from "./components/expenses-chart";
import { UserAvatarMenu } from "./components/user-avatar-menu";
import { QuickActions } from "./components/quick-actions";
import { InvoiceCard } from "./components/invoice-card";
import { SummaryCard } from "./components/summary-card";
import { NewsList } from "./components/news-list";
import { ExtraSection } from "./components/extra-section";
import { Footer } from "./components/footer";
import { LayoutDashboard, Bell, Search } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60 mb-6 lg:mb-8 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 lg:h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 lg:w-9 lg:h-9 bg-indigo-600 rounded-lg lg:rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <LayoutDashboard className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
              </div>
              <span className="text-lg lg:text-xl font-black tracking-tighter">MarkBank</span>
            </div>

            <nav className="hidden lg:flex items-center">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Buscar transações..."
                  className="pl-10 pr-4 py-2 bg-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-64 transition-all"
                />
              </div>
            </nav>
          </div>

          <div className="flex items-center gap-3 lg:gap-6">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-[10px] font-black uppercase text-slate-400 leading-none mb-1">Bem-vindo</p>
                <p className="text-sm font-bold leading-none">Admin Account</p>
              </div>
              <UserAvatarMenu />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 space-y-8 lg:space-y-10 w-full box-border">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl lg:text-5xl font-black tracking-tighter text-slate-900">Dashboard</h1>
            <p className="text-slate-500 font-medium text-base lg:text-lg">
              Gerencie seu patrimônio com a inteligência do <span className="text-indigo-600 font-bold">MarkBank</span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="w-full sm:w-auto px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 shadow-sm cursor-pointer">
              Relatório PDF
            </button>
            <button className="w-full sm:w-auto px-5 py-3 bg-indigo-600 rounded-2xl text-sm font-bold text-white shadow-lg shadow-indigo-100 cursor-pointer">
              Nova Transferência
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch overflow-hidden">
          <div className="lg:col-span-2 space-y-6 lg:space-y-8 flex flex-col min-w-0">
            <BalanceCard />
            <InvoiceCard />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <QuickActions />
              <TransactionsList />
            </div>

            <ExpensesChart />
          </div>

          <div className="space-y-6 lg:space-y-8 flex flex-col min-w-0">
            <TransferForm />
            <FakeCard />
            <SummaryCard />
          </div>
        </section>

        <section className="space-y-8 lg:space-y-12">
          <NewsList />
          <ExtraSection />
        </section>
      </main>

      <Footer />
    </div>
  );
}