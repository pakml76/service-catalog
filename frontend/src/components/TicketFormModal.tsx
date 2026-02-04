import React, { useState } from 'react';
import { ticketApi } from '../services/api';

interface Props {
  serviceId: number;
  serviceName: string;
  onClose: () => void;
  onSave: () => void;
}

const TicketFormModal: React.FC<Props> = ({ serviceId, serviceName, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      await ticketApi.create({
        title,
        description,
        serviceId,
      });
      onSave();
    } catch {
      setError('Failed to create ticket');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Create Ticket</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>Service: {serviceName}</p>
        {error && <div className="error" style={{ marginBottom: '15px', background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '4px' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Brief description of the issue"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              placeholder="Detailed description of the issue..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Creating...' : 'Create Ticket'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketFormModal;
