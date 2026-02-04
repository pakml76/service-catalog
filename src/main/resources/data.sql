-- Users (password is 'password' encoded with BCrypt)
INSERT INTO users (id, username, password, full_name, email, role) VALUES
(1, 'admin', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'Admin User', 'admin@company.com', 'ADMIN'),
(2, 'john', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'John Smith', 'john@company.com', 'USER'),
(3, 'mary', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'Mary Johnson', 'mary@company.com', 'USER'),
(4, 'bob', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'Bob Wilson', 'bob@company.com', 'USER');

-- Categories
INSERT INTO categories (id, name, description) VALUES
(1, 'Infrastructure', 'Infrastructure and DevOps services'),
(2, 'Business Applications', 'Core business applications'),
(3, 'Communication', 'Communication and collaboration tools'),
(4, 'Security', 'Security and access management services'),
(5, 'Analytics', 'Data and analytics services');

-- Services
INSERT INTO services (id, name, description, owner_id, category_id, support_email, support_phone, support_slack, sla_reaction_minutes, sla_resolution_minutes, created_at) VALUES
(1, 'Kubernetes Cluster', 'Production Kubernetes cluster for container orchestration', 2, 1, 'k8s-support@company.com', '+1-555-0101', '#k8s-support', 15, 240, '2024-01-15 10:00:00'),
(2, 'CI/CD Pipeline', 'Jenkins-based continuous integration and deployment', 2, 1, 'ci-support@company.com', '+1-555-0102', '#ci-cd-support', 30, 480, '2024-01-20 11:00:00'),
(3, 'CRM System', 'Customer relationship management system', 3, 2, 'crm-support@company.com', '+1-555-0201', '#crm-help', 60, 1440, '2024-02-01 09:00:00'),
(4, 'ERP System', 'Enterprise resource planning system', 3, 2, 'erp-support@company.com', '+1-555-0202', '#erp-help', 30, 480, '2024-02-10 14:00:00'),
(5, 'Corporate Email', 'Microsoft 365 email service', 4, 3, 'email-support@company.com', '+1-555-0301', '#email-support', 15, 120, '2024-01-05 08:00:00'),
(6, 'Slack Workspace', 'Corporate Slack workspace administration', 4, 3, 'slack-admin@company.com', '+1-555-0302', '#slack-admin', 30, 240, '2024-01-10 09:00:00'),
(7, 'SSO Portal', 'Single sign-on authentication portal', 2, 4, 'sso-support@company.com', '+1-555-0401', '#sso-support', 15, 120, '2024-01-08 10:00:00'),
(8, 'VPN Service', 'Corporate VPN for remote access', 2, 4, 'vpn-support@company.com', '+1-555-0402', '#vpn-help', 30, 180, '2024-01-12 11:00:00'),
(9, 'Data Warehouse', 'Snowflake-based data warehouse', 3, 5, 'dw-support@company.com', '+1-555-0501', '#data-warehouse', 60, 480, '2024-02-15 10:00:00'),
(10, 'BI Dashboard', 'Tableau business intelligence dashboards', 4, 5, 'bi-support@company.com', '+1-555-0502', '#bi-help', 120, 1440, '2024-02-20 13:00:00');

-- Tickets
INSERT INTO tickets (id, title, description, service_id, author_id, status, created_at, resolved_at) VALUES
(1, 'Pod crash loop', 'Production pods are constantly restarting', 1, 3, 'RESOLVED', '2024-12-01 09:00:00', '2024-12-01 11:30:00'),
(2, 'Pipeline timeout', 'Build pipeline times out on integration tests', 2, 4, 'IN_PROGRESS', '2024-12-05 14:00:00', NULL),
(3, 'Cannot access CRM', 'Getting 403 error when trying to access CRM', 3, 2, 'NEW', '2024-12-10 10:00:00', NULL),
(4, 'Email sync issues', 'Outlook not syncing with mobile', 5, 3, 'RESOLVED', '2024-12-08 08:00:00', '2024-12-08 09:15:00'),
(5, 'VPN disconnects', 'VPN drops connection every 30 minutes', 8, 4, 'IN_PROGRESS', '2024-12-09 16:00:00', NULL),
(6, 'SSO login failure', 'Cannot login through SSO portal', 7, 3, 'CLOSED', '2024-12-02 11:00:00', '2024-12-02 12:00:00'),
(7, 'Dashboard loading slow', 'BI dashboard takes 5 minutes to load', 10, 2, 'NEW', '2024-12-11 09:30:00', NULL),
(8, 'Slack notification issues', 'Not receiving Slack notifications', 6, 2, 'RESOLVED', '2024-12-07 13:00:00', '2024-12-07 14:30:00'),
(9, 'ERP report error', 'Monthly sales report showing wrong data', 4, 4, 'NEW', '2024-12-12 10:00:00', NULL),
(10, 'Data warehouse query timeout', 'Complex queries timing out', 9, 2, 'IN_PROGRESS', '2024-12-06 15:00:00', NULL);
