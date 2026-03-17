'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

interface TerminalLine {
  type: 'input' | 'output' | 'system';
  text: string;
}

const WELCOME = `Alishba OS Terminal v2.0
Type 'help' to see what I can do.
I am Alishba's AI. Ask me anything.`;

const HELP_TEXT = `Available commands:
  help      - Show this help message
  projects  - List my projects
  skills    - Show my skill areas
  contact   - Get my contact info
  clear     - Clear the terminal

Or just type a question and I will answer.`;

const PROJECTS_TEXT = `Projects:
  X AI Agent      - Automated Twitter presence
  BPac AI IDE     - AI-powered Solidity IDE
  Transcrypt AI   - Meeting transcription and translation
  CodeBot         - Codebase Q&A assistant
  Fake News Det.  - Headline fact-checker
  Aurpay Chatbot  - 24/7 customer support`;

const SKILLS_TEXT = `Skill Areas:
  LLMs       - LangChain, LlamaIndex, RAG, Agents
  ML         - PyTorch, TensorFlow, Scikit-learn
  MLOps      - Docker, CI/CD, Monitoring
  Robotics   - Mechatronics, CAD, Automation`;

const CONTACT_TEXT = `Contact:
  Email    - alishba.z.abbasi@gmail.com
  LinkedIn - linkedin.com/in/alishba-zafar-abbasi`;

export default function TerminalApp() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'system', text: WELCOME },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const addOutput = useCallback((text: string) => {
    setLines((prev) => [...prev, { type: 'output', text }]);
  }, []);

  const handleCommand = useCallback(
    async (cmd: string) => {
      const trimmed = cmd.trim().toLowerCase();

      if (trimmed === 'help') { addOutput(HELP_TEXT); return; }
      if (trimmed === 'projects') { addOutput(PROJECTS_TEXT); return; }
      if (trimmed === 'skills') { addOutput(SKILLS_TEXT); return; }
      if (trimmed === 'contact') { addOutput(CONTACT_TEXT); return; }
      if (trimmed === 'clear') { setLines([]); return; }

      setIsStreaming(true);
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: cmd }),
        });

        if (!res.ok || !res.body) {
          addOutput('Connection error. Try again.');
          setIsStreaming(false);
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = '';

        setLines((prev) => [...prev, { type: 'output', text: '' }]);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines_data = chunk.split('\n');

          for (const line of lines_data) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') break;
              try {
                const parsed = JSON.parse(data);
                if (parsed.text) {
                  accumulated += parsed.text;
                  setLines((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = { type: 'output', text: accumulated };
                    return updated;
                  });
                }
              } catch {
                // skip malformed chunks
              }
            }
          }
        }

        if (!accumulated) {
          setLines((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = { type: 'output', text: 'No response received.' };
            return updated;
          });
        }
      } catch {
        addOutput('Failed to connect. Check your API key.');
      }
      setIsStreaming(false);
    },
    [addOutput]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;
    setLines((prev) => [...prev, { type: 'input', text: input }]);
    handleCommand(input);
    setInput('');
  };

  return (
    <div
      className="flex flex-col h-full font-mono text-xs sm:text-sm"
      style={{ background: '#0a0e14' }}
      onClick={() => inputRef.current?.focus()}
    >
      <div ref={scrollRef} className="flex-1 overflow-auto p-2 sm:p-3 space-y-1">
        {lines.map((line, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {line.type === 'input' ? (
              <span>
                <span style={{ color: '#0FFFD4' }}>alishba@os</span>
                <span style={{ color: '#6B7EA8' }}>:</span>
                <span style={{ color: '#B16FFF' }}>~</span>
                <span style={{ color: '#6B7EA8' }}>$ </span>
                <span style={{ color: '#E8F0FF' }}>{line.text}</span>
              </span>
            ) : line.type === 'system' ? (
              <span style={{ color: '#0FFFD4' }}>{line.text}</span>
            ) : (
              <span style={{ color: '#c5d0de' }}>{line.text}</span>
            )}
          </div>
        ))}
        {isStreaming && (
          <span
            className="cursor-blink inline-block"
            style={{ width: 7, height: 14, background: '#0FFFD4' }}
          >
            &nbsp;
          </span>
        )}
      </div>
      <form onSubmit={handleSubmit} className="flex items-center px-2 sm:px-3 py-1.5 sm:py-2 border-t border-white/5">
        <span style={{ color: '#0FFFD4' }}>alishba@os</span>
        <span style={{ color: '#6B7EA8' }}>:</span>
        <span style={{ color: '#B16FFF' }}>~</span>
        <span style={{ color: '#6B7EA8' }}>$ </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent outline-none ml-1"
          style={{ color: '#E8F0FF', caretColor: '#0FFFD4', fontSize: 'inherit' }}
          disabled={isStreaming}
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
