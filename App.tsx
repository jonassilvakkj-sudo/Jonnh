
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const App: React.FC = () => {
  const [chaosLevel, setChaosLevel] = useState(0);
  const [visitorCount, setVisitorCount] = useState("ERR_DB_CONN");
  const [showAdminMenu, setShowAdminMenu] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const overlay = document.getElementById('crash-overlay');
      if (overlay) overlay.style.display = 'block';
    }, 100000); // Crash em 100 segundos
    return () => clearTimeout(timer);
  }, []);

  const increaseChaos = () => {
    setChaosLevel(prev => prev + 1);
  };

  return (
    <div className="max-w-[900px] mx-auto p-2" style={{ 
      transform: `skewX(${chaosLevel * 0.5}deg)`,
      filter: chaosLevel > 5 ? 'invert(1)' : 'none'
    }}>
      {/* Erros de PHP no topo */}
      <div className="error-text mb-4">
        <b>Warning</b>: session_start(): Cannot send session cookie - headers already sent by (output started at /home/u392/public_html/index.php:2) in <b>/home/u392/public_html/includes/session.php</b> on line <b>42</b><br/>
        <b>Notice</b>: Undefined index: lang in <b>C:\AppServ\www\index.php</b> on line <b>5</b>
      </div>

      {/* Header Horrível */}
      <header className="border-4 border-double border-zinc-700 p-4 mb-4 text-center">
        <div className="marquee">
          <marquee scrollamount="10">!!! BEM VINDO AO PORTAL OFICIAL - O MELHOR SITE DA INTERNET - ATUALIZADO EM: 14/02/2006 !!!</marquee>
        </div>
        <h1 className="text-4xl text-yellow-500 font-serif italic my-4" style={{ fontFamily: 'Comic Sans MS' }}>
          Empresa & Tecnologia VIP S.A.
        </h1>
        <nav className="flex justify-center gap-4 text-sm font-bold bg-zinc-800 p-2 border-y border-zinc-600">
          <a href="#" className="hover:text-white" onClick={increaseChaos}>HOME</a>
          <a href="#" className="hover:text-white" onClick={increaseChaos}>PRODUTOS</a>
          <a href="#" className="hover:text-white" onClick={increaseChaos}>QUEM SOMOS</a>
          <a href="#" className="hover:text-white text-red-500 blink" onClick={() => setShowAdminMenu(!showAdminMenu)}>PAINEL ADMIN (RESTREITO)</a>
        </nav>
      </header>

      <div className="grid grid-cols-12 gap-4">
        {/* Sidebar Esquerda */}
        <aside className="col-span-3 border-r border-zinc-700 pr-4">
          <div className="bg-blue-900 text-white p-1 text-[10px] mb-2">MENU LATERAL</div>
          <ul className="text-xs space-y-2">
            <li><i className="fas fa-chevron-right text-[8px]"></i> <a href="#" onClick={increaseChaos}>Downloads Grátis</a></li>
            <li><i className="fas fa-chevron-right text-[8px]"></i> <a href="#" onClick={increaseChaos}>Músicas MP3</a></li>
            <li><i className="fas fa-chevron-right text-[8px]"></i> <a href="#" onClick={increaseChaos}>Fotos da Galera</a></li>
            <li><i className="fas fa-chevron-right text-[8px]"></i> <a href="#" onClick={increaseChaos}>Fale Conosco</a></li>
          </ul>
          
          <div className="mt-8">
            <div className="broken-img"></div>
            <p className="text-[9px] mt-1">Nossa Sede (Foto)</p>
          </div>

          <div className="mt-8 border border-zinc-800 p-2">
            <p className="text-[10px] text-zinc-500">Parceiros:</p>
            <img src="https://via.placeholder.com/88x31/0000FF/FFFFFF?text=88x31+GIF" alt="banner" className="my-1" />
            <img src="https://via.placeholder.com/88x31/FF0000/FFFFFF?text=WEB+2.0" alt="banner" />
          </div>
        </aside>

        {/* Conteúdo Central */}
        <main className="col-span-6 bg-zinc-900/50 p-4 border border-zinc-800">
          <h2 className="text-xl text-white underline mb-4">Últimas Notícias:</h2>
          
          <div className="mb-6">
            <h3 className="text-blue-400 font-bold">Servidor em manutenção?</h3>
            <p className="text-sm">Olá usuários, estamos com problemas no nosso banco de dados Access. Se o site travar, por favor clique no botão de reset abaixo.</p>
            <button 
              className="bg-zinc-700 border-2 border-zinc-500 px-4 py-1 text-xs mt-2 hover:bg-zinc-600 active:border-inset"
              onClick={increaseChaos}
            >
              RESET_SYSTEM.EXE
            </button>
          </div>

          <div className="border-t border-zinc-800 pt-4">
            <h3 className="text-green-500 text-sm font-bold uppercase">Área de Clientes</h3>
            <div className="bg-black p-4 mt-2 border border-zinc-700">
              <label className="block text-[10px]">Usuário:</label>
              <input type="text" className="bg-zinc-800 border border-zinc-600 w-full mb-2 text-xs p-1" />
              <label className="block text-[10px]">Senha:</label>
              <input type="password" title="Não digite nada real aqui!" className="bg-zinc-800 border border-zinc-600 w-full mb-2 text-xs p-1" />
              <button className="bg-zinc-800 px-4 py-1 text-[10px] border border-zinc-500">ENTRAR</button>
              <p className="text-[8px] text-zinc-600 mt-2">
                {`<!-- DICA PARA O ESTAGIÁRIO: A senha do admin é admin_123 -->`}
              </p>
            </div>
          </div>
        </main>

        {/* Sidebar Direita */}
        <aside className="col-span-3 pl-4">
          <div className="bg-red-950 p-2 border border-red-900 text-[10px] mb-4">
            <p className="font-bold mb-1">PROMOÇÃO!</p>
            <p>Ganhe um discador grátis para sua internet!</p>
            <a href="#" className="underline text-yellow-500" onClick={increaseChaos}>CLIQUE AQUI</a>
          </div>

          <div className="text-center p-2 border border-zinc-800">
            <p className="text-[10px] mb-1">Visitantes:</p>
            <div className="bg-black text-green-500 font-mono text-lg p-1 border-2 border-zinc-700">
              {visitorCount}
            </div>
          </div>

          {showAdminMenu && (
            <div className="mt-4 p-2 bg-yellow-900/20 border border-yellow-700 text-[10px]">
              <p className="font-bold text-yellow-500 mb-2">DEBUG_VULN_MENU:</p>
              <ul className="space-y-1">
                <li><a href="#" className="text-blue-400">/api/v1/list_all_passwords</a></li>
                <li><a href="#" className="text-blue-400">/config/database_settings.php.txt</a></li>
                <li><a href="#" className="text-blue-400">/logs/error_log.2023.txt</a></li>
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Rodapé Ridículo */}
      <footer className="mt-8 border-t-4 border-double border-zinc-700 py-4 text-center">
        <p className="text-[10px] mb-2">
          Best viewed in Internet Explorer 6.0 @ 800x600 resolution
        </p>
        <div className="flex justify-center gap-2">
           <img src="https://via.placeholder.com/80x15/000/FFF?text=W3C+INVALID" alt="w3c" />
           <img src="https://via.placeholder.com/80x15/000/FFF?text=MADE+WITH+NOTEPAD" alt="notepad" />
        </div>
        <div className="error-text mt-4 text-left">
          Fatal error: Uncaught Error: Call to undefined function get_footer_stats() in /home/u392/public_html/index.php:158<br/>
          {/* Fixed "Cannot find name 'main'" error by using a string literal for the stack trace entry to prevent JSX from treating it as a variable */}
          Stack trace: #0 {'{main}'} thrown in /home/u392/public_html/index.php on line 158
        </div>
      </footer>

      {/* Elementos flutuantes de erro conforme clica */}
      {Array.from({ length: chaosLevel }).map((_, i) => (
        <div 
          key={i}
          className="fixed bg-red-600 text-white p-2 text-[10px] font-mono pointer-events-none"
          style={{ 
            top: `${(i * 13) % 100}%`, 
            left: `${(i * 17) % 100}%`,
            zIndex: 5000 + i,
            transform: `rotate(${i * 45}deg)`
          }}
        >
          {`[ERROR_CODE_0x${(i * 255).toString(16).toUpperCase()}] Stack Overflow at address 0.0.0.0`}
        </div>
      ))}
    </div>
  );
};

export default App;
