import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { message } = await request.json();

  let aiResponse = "I'm sorry, I don't understand that yet. Can you please rephrase?";

  if (message.toLowerCase().includes("missed in last 4 days")) {
    aiResponse = "In the last 4 days, there were discussions about product launches, a long debate on pricing, and several questions about skincare. Would you like a summary of any specific topic?";
  } else if (message.toLowerCase().includes("hello")) {
    aiResponse = "Hello there! How can I assist you with your WhatsApp chats today?";
  } else if (message.toLowerCase().includes("pricing")) {
    aiResponse = "Regarding pricing, there was a lengthy discussion on the new tiered pricing model proposed for the premium product. Key points included customer feedback on the highest tier and suggestions for a more flexible payment plan.";
  } else if (message.toLowerCase().includes("skincare")) {
    aiResponse = "For skincare, members discussed new product ingredients, shared personal routines, and asked for recommendations for sensitive skin. One user specifically asked for a link to the new serum.";
  } else if (message.toLowerCase().includes("product link")) {
    aiResponse = "Sure, which product link are you looking for? Please specify the product name.";
  } else if (message.toLowerCase().includes("summarize")) {
    aiResponse = "Please tell me what you'd like me to summarize and for what time period. For example, 'summarize discussions about marketing strategies from last week'.";
  } else if (message.toLowerCase().includes("leads")) {
    aiResponse = "To identify leads, please provide your criteria. For example, 'show me users who asked about pricing in the last 3 days' or 'find first-time chatters who asked questions'.";
  }

  return NextResponse.json({ response: aiResponse });
}