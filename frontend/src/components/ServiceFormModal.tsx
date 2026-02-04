import React, { useState } from 'react';
import type { Category, Service, ServiceCreateDto } from '../types';
import { serviceApi } from '../services/api';

interface Props {
  service?: Service;
  categories: Category[];
  onClose: () => void;
  onSave: () => void;
}

const ServiceFormModal: React.FC<Props> = ({ service, categories, onClose, onSave }) => {
  const [formData, setFormData] = useState<ServiceCreateDto>({
    name: service?.name || '',
    description: service?.description || '',
    categoryId: service?.categoryId || (categories[0]?.id || 0),
    supportEmail: service?.supportEmail || '',
    supportPhone: service?.supportPhone || '',
    supportSlack: service?.supportSlack || '',
    slaReactionMinutes: service?.slaReactionMinutes || 60,
    slaResolutionMinutes: service?.slaResolutionMinutes || 480,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'categoryId' || name === 'slaReactionMinutes' || name === 'slaResolutionMinutes'
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      if (service) {
        await serviceApi.update(service.id, formData);
      } else {
        await serviceApi.create(formData);
      }
      onSave();
    } catch {
      setError('Failed to save service');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{service ? 'Edit Service' : 'Create Service'}</h2>
        {error && <div className="error" style={{ marginBottom: '15px', background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '4px' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="categoryId">Category *</label>
            <select
              id="categoryId"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              required
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="supportEmail">Support Email</label>
              <input
                type="email"
                id="supportEmail"
                name="supportEmail"
                value={formData.supportEmail}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="supportPhone">Support Phone</label>
              <input
                type="text"
                id="supportPhone"
                name="supportPhone"
                value={formData.supportPhone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="supportSlack">Slack Channel</label>
            <input
              type="text"
              id="supportSlack"
              name="supportSlack"
              value={formData.supportSlack}
              onChange={handleChange}
              placeholder="#channel-name"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="slaReactionMinutes">SLA Reaction (minutes)</label>
              <input
                type="number"
                id="slaReactionMinutes"
                name="slaReactionMinutes"
                value={formData.slaReactionMinutes}
                onChange={handleChange}
                min="1"
              />
            </div>

            <div className="form-group">
              <label htmlFor="slaResolutionMinutes">SLA Resolution (minutes)</label>
              <input
                type="number"
                id="slaResolutionMinutes"
                name="slaResolutionMinutes"
                value={formData.slaResolutionMinutes}
                onChange={handleChange}
                min="1"
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ServiceFormModal;
