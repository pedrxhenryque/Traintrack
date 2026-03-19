import { useState, useEffect } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { getMockAlunos, saveMockAlunos } from '../data/mockAlunos';

export default function MensagensPersonal() {
  const [mensagens, setMensagens] = useState<{ id: number; de: 'personal' | 'aluno'; texto: string; data: string }[]>([]);
  const [novaMensagem, setNovaMensagem] = useState('');

  // For mock, we use the first aluno's messages as the current logged-in student
  const alunoId = 1; // Mock: assume logged-in student is id 1

  useEffect(() => {
    const alunos = getMockAlunos();
    const aluno = alunos.find(a => a.id === alunoId);
    if (aluno) setMensagens(aluno.mensagens);
  }, []);

  const sendMensagem = () => {
    if (!novaMensagem.trim()) return;
    const msg = {
      id: Date.now(),
      de: 'aluno' as const,
      texto: novaMensagem,
      data: new Date().toLocaleString('pt-BR'),
    };
    const updated = [...mensagens, msg];
    setMensagens(updated);
    setNovaMensagem('');

    // Persist to mock data
    const alunos = getMockAlunos();
    const idx = alunos.findIndex(a => a.id === alunoId);
    if (idx !== -1) {
      alunos[idx].mensagens = updated;
      saveMockAlunos(alunos);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-6">
        <MessageSquare className="h-6 w-6 text-primary" /> Mensagens com o Personal
      </h1>

      <div className="gym-card">
        <div className="flex flex-col gap-3 max-h-[450px] overflow-y-auto mb-4">
          {mensagens.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-12">
              Nenhuma mensagem ainda. Envie uma mensagem para seu personal!
            </p>
          )}
          {mensagens.map(msg => (
            <div
              key={msg.id}
              className={`p-3 rounded-lg max-w-[80%] ${
                msg.de === 'aluno'
                  ? 'bg-primary/10 text-foreground ml-auto'
                  : 'bg-muted text-foreground'
              }`}
            >
              <p className="text-xs font-medium text-muted-foreground mb-1">
                {msg.de === 'personal' ? 'Personal' : 'Você'}
              </p>
              <p className="text-sm">{msg.texto}</p>
              <p className="text-xs text-muted-foreground mt-1">{msg.data}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={novaMensagem}
            onChange={e => setNovaMensagem(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMensagem()}
            placeholder="Digite sua mensagem..."
            className="gym-input flex-1"
          />
          <button onClick={sendMensagem} className="gym-btn-primary flex items-center gap-2 text-sm">
            <Send className="h-4 w-4" /> Enviar
          </button>
        </div>
      </div>
    </div>
  );
}
