import { MadeWithDyad } from "@/components/made-with-dyad";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sidebar } from "@/components/layout/sidebar";
import { MainContent } from "@/components/layout/main-content";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between p-4 border-b bg-background">
        <h1 className="text-xl font-bold">AI WhatsApp Chatbot</h1>
        <ThemeToggle />
      </header>
      <div className="flex flex-1">
        <Sidebar />
        <MainContent />
      </div>
      <MadeWithDyad />
    </div>
  );
}