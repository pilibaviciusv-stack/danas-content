'use client';
import { useState, useEffect } from 'react';
import { LayoutGrid, Music, Film, Settings, Plus, Layers, PlaySquare, Video, Rss } from 'lucide-react';
import { AppState, Pipeline } from '@/lib/types';
import { loadState, saveState } from '@/lib/store';
import Board from '@/components/Board';
import MusicBank from '@/components/MusicBank';
import FootageLinks from '@/components/FootageLinks';
import PipelineSettings from '@/components/PipelineSettings';

type View = { type: 'pipeline'; id: string } | { type: 'music' } | { type: 'footage' } | { type: 'settings' };

function getPipelineIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes('youtube') || lower.includes('yt')) return <PlaySquare size={14} />;
  if (lower.includes('ig') || lower.includes('instagram') || lower.includes('story') || lower.includes('stories')) return <Layers size={14} />;
  return <Video size={14} />;
}

export default function Home() {
  const [state, setState] = useState<AppState | null>(null);
  const [view, setView] = useState<View>({ type: 'pipeline', id: 'shortform' });

  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
    setView({ type: 'pipeline', id: loaded.pipelines[0]?.id || 'shortform' });
  }, []);

  useEffect(() => {
    if (state) saveState(state);
  }, [state]);

  if (!state) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#0d0f14' }}>
      <div style={{ color: '#6366f1', fontSize: 14 }}>Loading...</div>
    </div>
  );

  const activePipeline = view.type === 'pipeline'
    ? state.pipelines.find(p => p.id === view.id) || state.pipelines[0]
    : null;

  const totalCards = state.cards.length;
  const thisWeek = state.cards.filter(c => {
    const d = new Date(c.updatedAt);
    const now = new Date();
    return now.getTime() - d.getTime() < 7 * 24 * 60 * 60 * 1000;
  }).length;

  const navItem = (label: string, icon: React.ReactNode, active: boolean, onClick: () => void) => (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 9, padding: '8px 12px', borderRadius: 8,
      background: active ? '#1e2130' : 'none', border: 'none', color: active ? '#e2e8f0' : '#64748b',
      cursor: 'pointer', fontSize: 13, fontWeight: active ? 600 : 400, width: '100%', textAlign: 'left',
      transition: 'all 0.15s'
    }}>
      {icon}{label}
    </button>
  );

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#0d0f14' }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: '#0a0c11', borderRight: '1px solid #1e2130', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px 16px', borderBottom: '1px solid #1e2130' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <LayoutGrid size={16} color="white" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0' }}>Content Hub</div>
              <div style={{ fontSize: 11, color: '#475569' }}>Danas · Vabanque</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <div style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
          {/* Pipelines section */}
          <div style={{ marginBottom: 4 }}>
            <div style={{ padding: '6px 12px', fontSize: 10, fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Pipelines</div>
            {state.pipelines.map(p => navItem(
              p.name,
              getPipelineIcon(p.name),
              view.type === 'pipeline' && view.id === p.id,
              () => setView({ type: 'pipeline', id: p.id })
            ))}
          </div>

          {/* Workspace section */}
          <div style={{ marginTop: 16, marginBottom: 4 }}>
            <div style={{ padding: '6px 12px', fontSize: 10, fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Workspace</div>
            {navItem('Music Bank', <Music size={14} />, view.type === 'music', () => setView({ type: 'music' }))}
            {navItem('Footage Links', <Film size={14} />, view.type === 'footage', () => setView({ type: 'footage' }))}
          </div>

          {/* Settings */}
          <div style={{ marginTop: 16 }}>
            <div style={{ padding: '6px 12px', fontSize: 10, fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Admin</div>
            {navItem('Pipelines', <Settings size={14} />, view.type === 'settings', () => setView({ type: 'settings' }))}
          </div>
        </div>

        {/* Stats footer */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid #1e2130' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 11, color: '#475569' }}>Total cards</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#e2e8f0' }}>{totalCards}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, color: '#475569' }}>Active this week</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#6366f1' }}>{thisWeek}</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #1e2130', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 11, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
              {view.type === 'pipeline' ? 'Pipeline' : view.type === 'music' ? 'Workspace' : view.type === 'footage' ? 'Workspace' : 'Admin'}
            </div>
            <h1 style={{ margin: '2px 0 0', fontSize: 22, fontWeight: 800, color: '#e2e8f0' }}>
              {view.type === 'pipeline' ? activePipeline?.name : view.type === 'music' ? 'Music Bank' : view.type === 'footage' ? 'Footage Links' : 'Pipelines'}
            </h1>
          </div>

          {view.type === 'pipeline' && activePipeline && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, color: '#475569' }}>
                {state.cards.filter(c => c.pipelineId === activePipeline.id).length} cards
              </span>
              <button
                onClick={() => {
                  const firstStage = activePipeline.stages[0];
                  if (!firstStage) return;
                  const newCard = {
                    id: Math.random().toString(36).substr(2, 9) + Date.now().toString(36),
                    title: 'New card', stageId: firstStage.id, pipelineId: activePipeline.id,
                    type: 'Top of Funnel' as const, editor: '', format: '', scheduledDate: '', cost: '',
                    headline: '', rawFileLink: '', referenceLink: '', frameLink: '', musicLink: '',
                    idea: '', hook: '', body: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
                  };
                  setState(prev => prev ? { ...prev, cards: [...prev.cards, newCard] } : prev);
                }}
                style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
                <Plus size={15} /> New Card
              </button>
            </div>
          )}
        </div>

        {/* Content area */}
        <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
          {view.type === 'pipeline' && activePipeline && (
            <Board
              pipeline={activePipeline}
              cards={state.cards}
              users={state.users}
              onCardsChange={cards => setState(prev => prev ? { ...prev, cards } : prev)}
            />
          )}
          {view.type === 'music' && (
            <MusicBank
              tracks={state.musicBank}
              onChange={musicBank => setState(prev => prev ? { ...prev, musicBank } : prev)}
            />
          )}
          {view.type === 'footage' && (
            <FootageLinks
              items={state.footageLinks}
              onChange={footageLinks => setState(prev => prev ? { ...prev, footageLinks } : prev)}
            />
          )}
          {view.type === 'settings' && (
            <PipelineSettings
              pipelines={state.pipelines}
              onChange={pipelines => {
                setState(prev => prev ? { ...prev, pipelines } : prev);
                if (view.type === 'settings') {
                  // stay on settings
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
