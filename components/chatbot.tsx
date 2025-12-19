'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, Send, X } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);

    // Check if user is logged in
    if (!user) {
      const greetings = ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'];
      const isGreeting = greetings.some(greeting => userMessage.toLowerCase().includes(greeting));

      setTimeout(() => {
        if (isGreeting) {
          setMessages(prev => [...prev, {
            role: 'assistant',
            content: 'Hello! I am here to help. Please sign in so I can access your data.'
          }]);
        } else {
          setMessages(prev => [...prev, {
            role: 'assistant',
            content: 'Please log in to access data.'
          }]);
        }
      }, 500);
      return;
    }

    setIsLoading(true);

    try {
      // Use client-side Groq API instead of server route
      const { getChatResponse } = await import('@/lib/groq-client');
      const response = await getChatResponse(userMessage);

      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 rounded-full w-12 h-12 shadow-lg"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {isOpen && (
        <div className="fixed inset-4 md:inset-auto md:bottom-4 md:right-4 md:w-96 md:h-[500px] z-50">
          <Card className="w-full h-full shadow-xl flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-4 py-3 flex-shrink-0">
              <CardTitle className="text-sm font-medium">Chat Assistant</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-6 w-6"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col flex-1 px-4 pb-4 pt-0 min-h-0">
              <div className="flex-1 overflow-y-auto space-y-2 mb-3 min-h-0">
                {messages.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Hi! I'm your TechSlashes assistant. Ask me about the dashboard!
                  </p>
                )}
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg text-sm leading-relaxed ${message.role === 'user'
                      ? 'bg-primary text-primary-foreground ml-8 max-w-[85%]'
                      : 'bg-muted mr-8 max-w-[85%]'
                      }`}
                  >
                    <div className="whitespace-pre-line">{message.content}</div>
                  </div>
                ))}
                {isLoading && (
                  <div className="bg-muted mr-8 p-3 rounded-lg text-sm max-w-[85%]">
                    Thinking...
                  </div>
                )}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  disabled={isLoading}
                  className="flex-1 text-sm"
                />
                <Button onClick={sendMessage} disabled={isLoading} size="icon" className="w-10 h-10">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}