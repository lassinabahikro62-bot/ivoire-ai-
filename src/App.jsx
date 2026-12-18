
import React, { useState } from 'react';
import {
  Bot, MessageSquare, Sparkles, History,
  Settings, Send, Menu, Plus, Zap
} from 'lucide-react';

export default function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [menu, setMenu] = useState(false);

  function sendMessage() {
    if (!message.trim()) return;

    setMessages(prev => [
      ...prev,
      { role: 'user', content: message }
    ]);

    setMessage('');
  }

  return (
    <div className="app">
      <aside className={menu ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <div className="logo"><Bot /></div>
          <div>
            <h2>IVOIRE AI</h2>
            <small>INTELLIGENCE ARTIFICIELLE</small>
          </div>
        </div>

        <button className="new-chat" onClick={() => setMessages([])}>
          <Plus size={18} /> Nouvelle conversation
        </button>

        <p className="nav-title">MENU PRINCIPAL</p>
        <div className="nav-item active"><MessageSquare /> Assistant IA</div>
        <div className="nav-item"><Sparkles /> Générateur de textes</div>
        <div className="nav-item"><History /> Historique</div>
        <div className="nav-item"><Zap /> Premium</div>

        <div className="sidebar-bottom">
          <Settings size={18} /> Paramètres
        </div>
      </aside>

      <main className="main">
        <header>
          <button className="menu-button" onClick={() => setMenu(!menu)}>
            <Menu />
          </button>
          <span className="header-brand">IVOIRE AI</span>
          <span className="online"><i /> En ligne</span>
        </header>

        <section className="chat">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon"><Sparkles size={34} /></div>
              <h1>Bienvenue sur <span>IVOIRE AI</span></h1>
              <p>Votre intelligence artificielle, toujours prête à vous aider.</p>

              <div className="suggestions">
                <button onClick={() => setMessage('Aide-moi à apprendre quelque chose.')}>
                  <Sparkles /> Apprendre quelque chose
                </button>
                <button onClick={() => setMessage('Donne-moi une idée de business.')}>
                  <Zap /> Idée de business
                </button>
                <button onClick={() => setMessage('Aide-moi avec mes devoirs.')}>
                  <MessageSquare /> Aide aux devoirs
                </button>
              </div>
            </div>
          ) : (
            <div className="messages">
              {messages.map((item, index) => (
                <div className="user-message" key={index}>
                  {item.content}
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="composer">
          <div className="input-wrap">
            <input
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Posez votre question à IVOIRE AI..."
            />
            <button onClick={sendMessage} aria-label="Envoyer">
              <Send size={19} />
            </button>
          </div>
          <small>IVOIRE AI peut parfois commettre des erreurs. Vérifiez les informations importantes.</small>
        </div>
      </main>
    </div>
  );
}
