import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Service, Category, Ticket } from '../types';
import { serviceApi, categoryApi, ticketApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ServiceFormModal from '../components/ServiceFormModal';
import TicketFormModal from '../components/TicketFormModal';

const ServiceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [service, setService] = useState<Service | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);

  const fetchData = async () => {
    if (!id) return;
    try {
      const [serviceData, categoriesData, ticketsData] = await Promise.all([
        serviceApi.getById(Number(id)),
        categoryApi.getAll(),
        ticketApi.getByServiceId(Number(id)),
      ]);
      setService(serviceData);
      setCategories(categoriesData);
      setTickets(ticketsData);
    } catch (error) {
      console.error('Failed to fetch service:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleDelete = async () => {
    if (!service || !confirm('Are you sure you want to delete this service?')) return;
    try {
      await serviceApi.delete(service.id);
      navigate('/');
    } catch (error) {
      console.error('Failed to delete service:', error);
    }
  };

  const handleServiceUpdated = () => {
    setShowEditModal(false);
    fetchData();
  };

  const handleTicketCreated = () => {
    setShowTicketModal(false);
    fetchData();
  };

  const getStatusClass = (status: string) => `status status-${status.toLowerCase()}`;

  if (loading) return <div>Loading...</div>;
  if (!service) return <div>Service not found</div>;

  const canEdit = user?.role === 'ADMIN' || user?.id === service.ownerId;

  return (
    <div>
      <div className="card-header" style={{ marginBottom: '20px' }}>
        <div>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/')}>
            &larr; Back to Services
          </button>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-primary" onClick={() => setShowTicketModal(true)}>
            Create Ticket
          </button>
          {canEdit && (
            <>
              <button className="btn btn-secondary" onClick={() => setShowEditModal(true)}>
                Edit
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      <div className="service-detail">
        <div className="main-info">
          <div className="card">
            <h2>{service.name}</h2>
            <span className="category-badge">{service.categoryName}</span>
            <p style={{ marginTop: '15px', color: '#666' }}>{service.description}</p>
          </div>

          <div className="card">
            <h3>Support Contacts</h3>
            <div className="info-row">
              <span className="info-label">Email:</span>
              <span className="info-value">{service.supportEmail || '-'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Phone:</span>
              <span className="info-value">{service.supportPhone || '-'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Slack:</span>
              <span className="info-value">{service.supportSlack || '-'}</span>
            </div>
          </div>

          <div className="card">
            <h3>Recent Tickets</h3>
            {tickets.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Status</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.slice(0, 5).map((ticket) => (
                    <tr key={ticket.id}>
                      <td>{ticket.title}</td>
                      <td>{ticket.authorName}</td>
                      <td>
                        <span className={getStatusClass(ticket.status)}>{ticket.status}</span>
                      </td>
                      <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No tickets yet</p>
            )}
          </div>
        </div>

        <div className="side-info">
          <div className="card">
            <h3>Service Info</h3>
            <div className="info-row">
              <span className="info-label">Owner:</span>
              <span className="info-value">{service.ownerName}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Created:</span>
              <span className="info-value">{new Date(service.createdAt).toLocaleDateString()}</span>
            </div>
            {service.updatedAt && (
              <div className="info-row">
                <span className="info-label">Updated:</span>
                <span className="info-value">{new Date(service.updatedAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>

          <div className="card sla-info">
            <h4>SLA</h4>
            <div className="info-row">
              <span className="info-label">Reaction Time:</span>
              <span className="info-value">{service.slaReactionMinutes} min</span>
            </div>
            <div className="info-row">
              <span className="info-label">Resolution Time:</span>
              <span className="info-value">{service.slaResolutionMinutes} min</span>
            </div>
          </div>
        </div>
      </div>

      {showEditModal && (
        <ServiceFormModal
          service={service}
          categories={categories}
          onClose={() => setShowEditModal(false)}
          onSave={handleServiceUpdated}
        />
      )}

      {showTicketModal && (
        <TicketFormModal
          serviceId={service.id}
          serviceName={service.name}
          onClose={() => setShowTicketModal(false)}
          onSave={handleTicketCreated}
        />
      )}
    </div>
  );
};

export default ServiceDetailPage;
