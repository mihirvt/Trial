import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-sidebar text-sidebar-foreground p-4 flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-sidebar-primary">Chats & Filters</h2>
      <div className="relative">
        <Input
          placeholder="Search chats or topics..."
          className="pl-8 bg-sidebar-background text-sidebar-foreground border-sidebar-border focus:ring-sidebar-ring"
        />
        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      </div>
      <Button variant="outline" className="justify-start gap-2 bg-sidebar-accent text-sidebar-accent-foreground border-sidebar-border hover:bg-sidebar-accent/80">
        <Filter className="h-4 w-4" />
        Apply Filters
      </Button>
      <nav className="flex-1">
        {/* Navigation items will go here */}
        <ul className="space-y-2">
          <li>
            <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
              All Chats
            </Button>
          </li>
          <li>
            <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
              My Groups
            </Button>
          </li>
          <li>
            <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
              Direct Messages
            </Button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}