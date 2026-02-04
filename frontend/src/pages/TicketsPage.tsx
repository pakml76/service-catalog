import React, { useState, useEffect } from 'react';
import type { Ticket, TicketStatus } from '../types';
import { ticketApi } from '../services/api';

const TicketsPage: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTickets = async () => {
    try {
      const data = await ticketApi.getAll();
      setTickets(data);
    } catch (error) {
      console.error('Failed to fetch tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleStatusChange = async (ticketId: number, newStatus: string) => {
    try {
      await ticketApi.updateStatus(ticketId, newStatus);
      fetchTickets();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const getStatusClass = (status: string) => `status status-${status.toLowerCase()}`;

  const statuses: TicketStatus[] = ['NEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="card-header" style={{ marginBottom: '20px' }}>
        <h2>Tickets</h2>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Service</th>
              <th>Author</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>#{ticket.id}</td>
                <td>
                  <strong>{ticket.title}</strong>
                  {ticket.description && (
                    <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '4px' }}>
                      {ticket.description.substring(0, 100)}...
                    </p>
                  )}
                </td>
                <td>{ticket.serviceName}</td>
                <td>{ticket.authorName}</td>
                <td>
                  <span className={getStatusClass(ticket.status)}>{ticket.status}</span>
                </td>
                <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
                <td>
                  <select
                    value={ticket.status}
                    onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                    style={{ padding: '4px 8px', fontSize: '0.9rem' }}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {tickets.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center' }}>
                  No tickets found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TicketsPage;
