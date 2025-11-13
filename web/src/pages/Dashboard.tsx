import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Subscription } from '../types';
import api from '../services/api';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState(false);

  useEffect(() => {
    loadSubscription();
  }, []);

  const loadSubscription = async () => {
    try {
      const response = await api.get('/subscriptions/my-subscription');
      setSubscription(response.data);
    } catch (error) {
      console.error('Failed to load subscription:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = async (plan: 'monthly' | 'yearly') => {
    if (!window.confirm(`Upgrade to ${plan} plan?`)) return;

    setUpgrading(true);
    try {
      await api.post('/subscriptions/subscribe', { plan, autoRenew: true });
      await loadSubscription();
      alert(`Successfully upgraded to ${plan} plan!`);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to upgrade subscription');
    } finally {
      setUpgrading(false);
    }
  };

  const getDaysRemaining = () => {
    if (!subscription) return 0;
    const now = new Date();
    const end = new Date(subscription.endDate);
    const diffTime = end.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>My Dashboard</h1>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>User Information</h2>
          <div className="info-row">
            <strong>Name:</strong> {user?.firstName} {user?.lastName}
          </div>
          <div className="info-row">
            <strong>Email:</strong> {user?.email}
          </div>
          <div className="info-row">
            <strong>Phone:</strong> {user?.phone || 'Not provided'}
          </div>
          <div className="info-row">
            <strong>Role:</strong> {user?.role}
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Subscription Status</h2>
          {subscription ? (
            <>
              <div className={`subscription-badge ${subscription.status}`}>
                {subscription.status.toUpperCase()}
              </div>
              <div className="info-row">
                <strong>Plan:</strong> {subscription.plan.replace('_', ' ').toUpperCase()}
              </div>
              <div className="info-row">
                <strong>Days Remaining:</strong> {getDaysRemaining()} days
              </div>
              <div className="info-row">
                <strong>End Date:</strong> {new Date(subscription.endDate).toLocaleDateString()}
              </div>
              <div className="info-row">
                <strong>Auto Renew:</strong> {subscription.autoRenew ? 'Yes' : 'No'}
              </div>
            </>
          ) : (
            <p>No subscription found</p>
          )}
        </div>
      </div>

      {subscription?.plan === 'free_trial' && (
        <div className="upgrade-section">
          <h2>Upgrade Your Plan</h2>
          <p>Get more features with our paid plans!</p>

          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Monthly Plan</h3>
              <div className="price">$29.99<span>/month</span></div>
              <ul className="features-list">
                <li>30 days access</li>
                <li>Unlimited orders</li>
                <li>Priority support</li>
                <li>No commitment</li>
              </ul>
              <button
                onClick={() => handleUpgrade('monthly')}
                disabled={upgrading}
                className="upgrade-button"
              >
                Upgrade to Monthly
              </button>
            </div>

            <div className="pricing-card featured">
              <div className="featured-badge">Best Value</div>
              <h3>Yearly Plan</h3>
              <div className="price">$299.99<span>/year</span></div>
              <div className="savings">Save $60!</div>
              <ul className="features-list">
                <li>365 days access</li>
                <li>Unlimited orders</li>
                <li>Priority support</li>
                <li>2 months free</li>
              </ul>
              <button
                onClick={() => handleUpgrade('yearly')}
                disabled={upgrading}
                className="upgrade-button"
              >
                Upgrade to Yearly
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
