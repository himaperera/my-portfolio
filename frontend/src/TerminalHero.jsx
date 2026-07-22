import { useState, useRef, useEffect } from 'react';

const COMMANDS = {
  whoami:
    "Himaya Sandamini — Software Engineering undergraduate at NSBM Green University.\nCurrently interning at CyphLab, building full-stack & Flutter apps.",
  skills: 'Java · Spring Boot · Flutter · MERN Stack · Selenium · Jest · CI/CD Testing',
  projects:
    "1. Smart Waste Management — Flutter & Firebase\n2. Online Auction Platform — Real-time bidding via SignalR\n\ntype 'projects 1' or 'projects 2' for more detail",
  'projects 1':
    'Smart Waste Management\nA Flutter + Firebase app for tracking and scheduling waste collection in real time.',
  'projects 2':
    'Online Auction Platform\nReal-time bidding platform built with SignalR for live price updates across connected clients.',
  contact: 'email: your.email@example.com\nwhatsapp: use the button in the nav above\nlinkedin: see socials below',
  help: 'available commands: whoami, skills, projects, contact, clear, help',
};

const WELCOME = [{ type: 'system', text: "type 'help' to see available commands." }];

function TerminalHero() {
  const [history, setHistory] = useState(WELCOME);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [history]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const entry = { type: 'input', text: raw };

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const output = COMMANDS[cmd];
    const response = output
      ? { type: 'output', text: output }
      : { type: 'error', text: `command not found: ${raw}\ntype 'help' for available commands.` };

    setHistory((h) => [...h, entry, response]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    }
  };

  return (
    <div className="terminal-window" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-titlebar">
        <span className="term-dot red" />
        <span className="term-dot yellow" />
        <span className="term-dot green" />
        <span className="terminal-title">himaya@portfolio: ~</span>
      </div>

      <div className="terminal-body">
        {history.map((line, idx) => (
          <div key={idx} className={`terminal-line ${line.type}`}>
            {line.type === 'input' ? (
              <>
                <span className="prompt">$</span> {line.text}
              </>
            ) : (
              line.text
            )}
          </div>
        ))}

        <div className="terminal-input-row">
          <span className="prompt">$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
            aria-label="Terminal command input"
          />
          <span className="terminal-caret" />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

export default TerminalHero;
