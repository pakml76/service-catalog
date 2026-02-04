import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Service, Category, User } from '../types';
import { serviceApi, categoryApi, userApi } from '../services/api';
import ServiceFormModal from '../components/ServiceFormModal';

const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [categoryFilter, setCategoryFilter] = useState<number | ''>('');
  const [ownerFilter, setOwnerFilter] = useState<number | ''>('');
  const [searchFilter, setSearchFilter] = useState('');

  const navigate = useNavigate();

  const fetchServices = async () => {
    setLoading(true);
    try {
      const data = await serviceApi.getAll({
        category: categoryFilter || undefined,
        owner: ownerFilter || undefined,
        search: searchFilter || undefined,
      });
      setServices(data);
    } catch (error) {
      console.error('Failed to fetch services:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [categoriesData, usersData] = await Promise.all([
          categoryApi.getAll(),
          userApi.getAll(),
        ]);
        setCategories(categoriesData);
        setUsers(usersData);
      } catch (error) {
        console.error('Failed to fetch initial data:', error);
      }
    };
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchServices();
  }, [categoryFilter, ownerFilter, searchFilter]);

  const handleServiceCreated = () => {
    setShowCreateModal(false);
    fetchServices();
  };

  return (
    <div>
      <div className="card-header" style={{ marginBottom: '20px' }}>
        <h2>Services</h2>
        <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
          Add Service
        </button>
      </div>

      <div className="filters">
        <div className="form-group">
          <label>Category</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value ? Number(e.target.value) : '')}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Owner</label>
          <select
            value={ownerFilter}
            onChange={(e) => setOwnerFilter(e.target.value ? Number(e.target.value) : '')}
          >
            <option value="">All Owners</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.fullName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Search</label>
          <input
            type="text"
            placeholder="Search services..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <p>Loading services...</p>
      ) : (
        <div className="service-grid">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card"
              onClick={() => navigate(`/services/${service.id}`)}
            >
              <h3>{service.name}</h3>
              <p>{service.description?.substring(0, 100)}...</p>
              <span className="category-badge">{service.categoryName}</span>
              <div className="meta">
                <span>Owner: {service.ownerName}</span>
                <span>SLA: {service.slaReactionMinutes}min</span>
              </div>
            </div>
          ))}
          {services.length === 0 && <p>No services found</p>}
        </div>
      )}

      {showCreateModal && (
        <ServiceFormModal
          categories={categories}
          onClose={() => setShowCreateModal(false)}
          onSave={handleServiceCreated}
        />
      )}
    </div>
  );
};

export default ServicesPage;
