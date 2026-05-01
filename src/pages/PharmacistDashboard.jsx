import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Package, ClipboardList, CheckCircle, PackageSearch, AlertTriangle, Filter, Search, User } from 'lucide-react';

export default function PharmacistDashboard() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (location.pathname.includes('/inventory')) setActiveTab('inventory');
    else setActiveTab('orders');
  }, [location.pathname]);

  const orders = [
    { id: 'ORD-8921', patient: 'Michael Chen', doc: 'Dr. Dhanush Gondela', time: '10 Mins Ago', status: 'Pending', items: 2 },
    { id: 'ORD-8920', patient: 'Sarah Jenkins', doc: 'Dr. Dhanush Gondela', time: '1 Hour Ago', status: 'Preparing', items: 1 },
    { id: 'ORD-8919', patient: 'Emily White', doc: 'Dr. Dhanush Gondela', time: '2 Hours Ago', status: 'Ready for Pickup', items: 3 },
    { id: 'ORD-8918', patient: 'David Ross', doc: 'Dr. Dhanush Gondela', time: '5 Hours Ago', status: 'Completed', items: 1 },
  ];

  const inventory = [
    { id: 'MED-101', name: 'Amoxicillin 500mg', generic: 'Amoxicillin', type: 'Antibiotic', stock: 450, min: 100, status: 'In Stock' },
    { id: 'MED-102', name: 'Lisinopril 10mg', generic: 'Lisinopril', type: 'ACE Inhibitor', stock: 85, min: 100, status: 'Low Stock' },
    { id: 'MED-103', name: 'Albuterol Inhaler', generic: 'Albuterol Sulfate', type: 'Bronchodilator', stock: 12, min: 20, status: 'Low Stock' },
    { id: 'MED-104', name: 'Ibuprofen 400mg', generic: 'Ibuprofen', type: 'NSAID', stock: 1200, min: 500, status: 'In Stock' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '4px' }}>Pharmacy Portal</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage incoming e-prescriptions and medication inventory.</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border)', marginBottom: '32px' }}>
        <button
          onClick={() => setActiveTab('orders')}
          style={{
            padding: '12px 24px', background: 'none', border: 'none', cursor: 'pointer',
            fontWeight: 500, fontSize: '1rem',
            color: activeTab === 'orders' ? 'var(--primary)' : 'var(--text-muted)',
            borderBottom: activeTab === 'orders' ? '3px solid var(--primary)' : '3px solid transparent',
            display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
          }}
        >
          <ClipboardList size={20} /> E-Prescription Orders
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          style={{
            padding: '12px 24px', background: 'none', border: 'none', cursor: 'pointer',
            fontWeight: 500, fontSize: '1rem',
            color: activeTab === 'inventory' ? 'var(--primary)' : 'var(--text-muted)',
            borderBottom: activeTab === 'inventory' ? '3px solid var(--primary)' : '3px solid transparent',
            display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
          }}
        >
          <PackageSearch size={20} /> Inventory Management
        </button>
      </div>

      {activeTab === 'orders' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) minmax(250px, 1fr) minmax(250px, 1fr)', gap: '24px' }}>

          <div className="card" style={{ padding: '24px', gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--surface-hover)' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ position: 'relative' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-muted)' }} />
                <input type="text" className="input-field" placeholder="Search orders by ID or Patient..." style={{ paddingLeft: '36px', width: '300px' }} />
              </div>
              <button className="btn btn-secondary"><Filter size={18} /> Filter Status</button>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span className="badge" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary-hover)', fontSize: '0.875rem' }}>14 New Today</span>
              <span className="badge" style={{ backgroundColor: '#fef3c7', color: '#92400e', fontSize: '0.875rem' }}>5 Pending</span>
            </div>
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {orders.map(order => (
              <div key={order.id} className="card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                  <div style={{ padding: '16px', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '12px' }}>
                    <ClipboardList size={28} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {order.id}
                      <span className={`badge ${order.status === 'Completed' ? 'badge-success' :
                          order.status === 'Ready for Pickup' ? 'badge-primary' :
                            order.status === 'Preparing' ? 'badge-warning' : ''
                        }`} style={{ background: order.status === 'Pending' ? 'var(--border)' : undefined }}>{order.status}</span>
                    </h3>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><User size={14} /> {order.patient}</span>
                      <span>•</span>
                      <span>Rx from {order.doc}</span>
                      <span>•</span>
                      <span>{order.time}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, marginRight: '16px', textAlign: 'right' }}>
                    <div>{order.items}</div>
                    <div style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Items</div>
                  </div>
                  <button className="btn btn-secondary">View Details</button>
                  {order.status === 'Pending' && <button className="btn btn-primary">Process Order</button>}
                  {order.status === 'Preparing' && <button className="btn" style={{ backgroundColor: '#10b981', color: 'white' }}><CheckCircle size={18} /> Mark Ready</button>}
                  {order.status === 'Ready for Pickup' && <button className="btn btn-primary"><Package size={18} /> Complete Delivery</button>}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-hover)' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-muted)' }} />
              <input type="text" className="input-field" placeholder="Search medication inventory..." style={{ paddingLeft: '36px', height: '36px', width: '300px' }} />
            </div>
            <button className="btn btn-primary"><Package size={18} /> Check-in Supply</button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ color: 'var(--text-muted)', fontSize: '0.875rem', background: 'var(--surface)' }}>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Medication ID</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Name & Generic</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Category</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>Current Stock</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Status</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(med => (
                <tr key={med.id} style={{ borderBottom: '1px solid var(--border)' }} className="hover:bg-slate-50">
                  <td style={{ padding: '16px 24px', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>{med.id}</td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ fontWeight: 600 }}>{med.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{med.generic}</div>
                  </td>
                  <td style={{ padding: '16px 24px', color: 'var(--text-muted)' }}>{med.type}</td>
                  <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                    <span style={{ fontWeight: 600, fontSize: '1.125rem', color: med.stock <= med.min ? 'var(--danger)' : 'var(--text-main)' }}>{med.stock}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Min: {med.min}</span>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    {med.stock <= med.min ? (
                      <span className="badge badge-warning" style={{ color: '#991b1b', backgroundColor: '#fee2e2', display: 'flex', gap: '4px' }}><AlertTriangle size={14} /> Low Stock</span>
                    ) : (
                      <span className="badge badge-success">In Stock</span>
                    )}
                  </td>
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    <button className="btn-secondary" style={{ padding: '4px 12px', fontSize: '0.875rem' }}>Update Stock</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
