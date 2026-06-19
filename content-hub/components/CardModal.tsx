'use client';
import { useState } from 'react';
import { X, ExternalLink, Trash2, Copy } from 'lucide-react';
import { ContentCard, CardType } from '@/lib/types';

interface Props {
  card: ContentCard;
  users: string[];
  onSave: (card: ContentCard) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const CARD_TYPES: CardType[] = ['Top of Funnel', 'Middle of Funnel', 'Bottom of Funnel'];

export default function CardModal({ card, users, onSave, onDelete, onClose }: Props) {
  const [data, setData] = useState<ContentCard>({ ...card });

  const set = (field: keyof ContentCard, value: string) =>
    setData(prev => ({ ...prev, [field]: value }));

  const handleSave = () => {
    onSave({ ...data, updatedAt: new Date().toISOString() });
    onClose();
  };

  const Field = ({ label, field, multiline = false, placeholder = 'Empty', link = false }: {
    label: string; field: keyof ContentCard; multiline?: boolean; placeholder?: string; link?: boolean;
  }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</label>
      <div style={{ position: 'relative' }}>
        {multiline ? (
          <textarea
            value={data[field] as string}
            onChange={e => set(field, e.target.value)}
            placeholder={placeholder}
            rows={3}
            style={{
              width: '100%', background: '#1a1d26', border: '1px solid #2d3148',
              borderRadius: 8, padding: '10px 12px', color: '#e2e8f0', fontSize: 14,
              resize: 'vertical', outline: 'none', fontFamily: 'inherit'
            }}
          />
        ) : (
          <input
            value={data[field] as string}
            onChange={e => set(field, e.target.value)}
            placeholder={placeholder}
            style={{
              width: '100%', background: '#1a1d26', border: '1px solid #2d3148',
              borderRadius: 8, padding: '10px 12px', color: '#e2e8f0', fontSize: 14,
              outline: 'none', fontFamily: 'inherit',
              paddingRight: link ? 36 : 12
            }}
          />
        )}
        {link && data[field] && (
          <a href={data[field] as string} target="_blank" rel="noopener noreferrer"
            style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#6366f1' }}>
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </div>
  );

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: '#13151e', borderRadius: 16, width: '100%', maxWidth: 640,
        maxHeight: '90vh', overflow: 'auto', border: '1px solid #2d3148'
      }}>
        {/* Header */}
        <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #1e2130', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <input
            value={data.title}
            onChange={e => set('title', e.target.value)}
            style={{ background: 'none', border: 'none', color: '#e2e8f0', fontSize: 18, fontWeight: 700, outline: 'none', flex: 1 }}
            placeholder="Card title..."
          />
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Row 1 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Type</label>
              <select value={data.type} onChange={e => set('type', e.target.value)}
                style={{ background: '#1a1d26', border: '1px solid #2d3148', borderRadius: 8, padding: '10px 12px', color: '#e2e8f0', fontSize: 14, outline: 'none' }}>
                {CARD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Editor</label>
              <select value={data.editor} onChange={e => set('editor', e.target.value)}
                style={{ background: '#1a1d26', border: '1px solid #2d3148', borderRadius: 8, padding: '10px 12px', color: '#e2e8f0', fontSize: 14, outline: 'none' }}>
                <option value="">Select editor...</option>
                {users.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>

          {/* Row 2 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Field label="Format" field="format" placeholder="screen share, talking head..." />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Scheduled Post Date</label>
              <input type="date" value={data.scheduledDate} onChange={e => set('scheduledDate', e.target.value)}
                style={{ background: '#1a1d26', border: '1px solid #2d3148', borderRadius: 8, padding: '10px 12px', color: '#e2e8f0', fontSize: 14, outline: 'none' }}
              />
            </div>
          </div>

          {/* Row 3 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Cost ($)</label>
              <input type="number" value={data.cost} onChange={e => set('cost', e.target.value)} placeholder="0"
                style={{ background: '#1a1d26', border: '1px solid #2d3148', borderRadius: 8, padding: '10px 12px', color: '#e2e8f0', fontSize: 14, outline: 'none' }}
              />
            </div>
            <Field label="Headline" field="headline" placeholder="Video headline..." />
          </div>

          {/* Links row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            <Field label="Raw File Link" field="rawFileLink" placeholder="Drive link..." link />
            <Field label="Reference Link" field="referenceLink" placeholder="Reference..." link />
            <Field label="Frame.io Link" field="frameLink" placeholder="Frame.io..." link />
          </div>

          <Field label="Music Link" field="musicLink" placeholder="Paste a link to the music for this video — pull from Music Bank" link />
          <Field label="Idea" field="idea" multiline placeholder="The initial idea / concept for this piece..." />
          <Field label="Hook" field="hook" multiline placeholder="Opening hook..." />
          <Field label="Body" field="body" multiline placeholder="Content body / talking points..." />
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid #1e2130', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => { onDelete(card.id); onClose(); }}
              style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#2d1515', border: '1px solid #5c1f1f', color: '#f87171', borderRadius: 8, padding: '8px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
              <Trash2 size={14} /> Delete
            </button>
            <button onClick={() => {
              navigator.clipboard.writeText(window.location.href + '?card=' + card.id);
            }} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#1a1d26', border: '1px solid #2d3148', color: '#94a3b8', borderRadius: 8, padding: '8px 14px', cursor: 'pointer', fontSize: 13 }}>
              <Copy size={14} /> Copy link
            </button>
          </div>
          <button onClick={handleSave}
            style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 20px', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
