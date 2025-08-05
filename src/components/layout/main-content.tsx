import React from 'react';
import { ChatInterface } from '@/components/chat/chat-interface';

export function MainContent() {
  return (
    <main className="flex-1 p-4 bg-background flex flex-col">
      <h2 className="text-2xl font-bold mb-4">Chat Interface</h2>
      <ChatInterface />
    </main>
  );
}