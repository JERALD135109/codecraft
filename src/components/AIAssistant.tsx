import { useEffect, useRef, useState } from 'react';
import { Sparkles, X, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

type Msg = { role: 'bot' | 'user'; text: string };

const suggestions = [
  'What services do you offer?',
  'How much does a website cost?',
  'Book a free consultation',
  'Do you build AI chatbots?',
];

const replies: Record<string, string> = {
  services:
    'We offer Website Development, E-Commerce, AI Development, SaaS, Mobile Apps, UI/UX Design, Branding, ERP & CRM Solutions, and more. Which one interests you?',
  cost: 'A landing page starts at $199, business websites at $499, and custom platforms vary. Use our live quotation generator for an instant estimate!',
  consultation:
    'Great! You can book a free consultation via the Contact section. We will schedule a call within 24 hours.',
  ai: 'Yes! We build AI chatbots, RAG systems, and automation workflows using OpenAI, Claude, and custom models. Would you like a quote?',
  hello: 'Hi there! How can I help you build something amazing today?',
  default:
    'Great question! For detailed answers, please use our contact form or book a free consultation. I can also help you get an instant quote.',
};

function getReply(input: string): string {
  const t = input.toLowerCase();
  if (t.includes('service') || t.includes('offer')) return replies.services;
  if (t.includes('cost') || t.includes('price') || t.includes('much') || t.includes('quote')) return replies.cost;
  if (t.includes('consult') || t.includes('book') || t.includes('call') || t.includes('meeting')) return replies.consultation;
  if (t.includes('ai') || t.includes('chatbot') || t.includes('automation')) return replies.ai;
  if (t.includes('hello') || t.includes('hi') || t.includes('hey')) return replies.hello;
  return replies.default;
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'bot', text: 'Hi! I am Crafty, your AI assistant. Ask me about our services, pricing, or book a consultation!' },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, open]);

  const send = (text?: string) => {
    const content = (text ?? input).trim();
    if (!content) return;
    setMsgs((m) => [...m, { role: 'user', text: content }]);
    setInput('');
    setTimeout(() => {
      setMsgs((m) => [...m, { role: 'bot', text: getReply(content) }]);
    }, 600);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full shadow-glow-lg transition-all',
          'bg-emerald-500 text-black hover:scale-110',
        )}
        aria-label="AI Assistant"
      >
        {open ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6 animate-pulse-glow" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[28rem] w-[22rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-3xl glass shadow-card">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-[var(--border)] p-4">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500 text-black">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-700">Crafty AI</div>
              <div className="flex items-center gap-1 text-xs text-emerald-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="ml-auto grid h-8 w-8 place-items-center rounded-full hover:bg-emerald-500/10">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div key={i} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div
                  className={cn(
                    'max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm',
                    m.role === 'user' ? 'bg-emerald-500 text-black' : 'glass',
                  )}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Suggestions */}
          {msgs.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 px-4 pb-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-xs font-500 text-emerald-500 transition-colors hover:bg-emerald-500/20"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="flex items-center gap-2 border-t border-[var(--border)] p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Type a message..."
              className="flex-1 rounded-xl border border-[var(--border)] bg-transparent px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
            />
            <button
              onClick={() => send()}
              className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500 text-black shadow-glow"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
