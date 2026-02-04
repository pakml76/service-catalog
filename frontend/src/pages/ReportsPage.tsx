import React, { useState, useEffect } from 'react';
import type { Report } from '../types';
import { reportApi } from '../services/api';

const ReportsPage: React.FC = () => {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const today = new Date();
  const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [fromDate, setFromDate] = useState(thirtyDaysAgo.toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(today.toISOString().split('T')[0]);

  const fetchReport = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await reportApi.getTicketsByService(fromDate, toDate);
      setReport(data);
    } catch {
      setError('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const maxCount = report?.ticketsByService
    ? Math.max(...report.ticketsByService.map((s) => s.ticketCount), 1)
    : 1;

  return (
    <div>
      <div className="card-header" style={{ marginBottom: '20px' }}>
        <h2>Reports</h2>
      </div>

      <div className="card">
        <h3>Tickets by Service</h3>
        <div className="filters" style={{ marginTop: '15px' }}>
          <div className="form-group">
            <label>From</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>To</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={fetchReport}>
            Generate Report
          </button>
        </div>

        {error && <div className="error" style={{ marginTop: '15px' }}>{error}</div>}

        {loading ? (
          <p>Loading...</p>
        ) : report ? (
          <div style={{ marginTop: '20px' }}>
            <div style={{ marginBottom: '20px', padding: '15px', background: '#f5f5f5', borderRadius: '4px' }}>
              <strong>Period:</strong> {report.from} - {report.to}
              <br />
              <strong>Total Tickets:</strong> {report.totalTickets}
            </div>

            {report.ticketsByService.length > 0 ? (
              <div className="report-chart">
                {report.ticketsByService.map((service) => (
                  <div key={service.serviceId} className="chart-bar">
                    <div className="chart-label">{service.serviceName}</div>
                    <div
                      className="chart-bar-fill"
                      style={{
                        width: `${(service.ticketCount / maxCount) * 100}%`,
                        minWidth: '50px',
                      }}
                    >
                      {service.ticketCount}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No tickets found in this period</p>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ReportsPage;
