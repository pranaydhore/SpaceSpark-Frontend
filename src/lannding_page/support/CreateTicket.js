import React, { useState } from 'react';
import { Search, Plus, Clock, CheckCircle, XCircle, AlertCircle, Send, Filter, Download, Eye } from 'lucide-react';

const CreateTicket = () => {
  const [tickets, setTickets] = useState([
    {
      id: '#TCK-001',
      subject: 'Unable to place order',
      category: 'Trading',
      priority: 'High',
      status: 'Open',
      created: '2025-08-20',
      lastReply: '2025-08-22',
      description: 'Getting error while placing buy order for RELIANCE'
    },
    {
      id: '#TCK-002',
      subject: 'Account verification pending',
      category: 'Account',
      priority: 'Medium',
      status: 'In Progress',
      created: '2025-08-19',
      lastReply: '2025-08-21',
      description: 'Documents submitted but verification still pending'
    },
    {
      id: '#TCK-003',
      subject: 'Withdrawal not processed',
      category: 'Funds',
      priority: 'High',
      status: 'Resolved',
      created: '2025-08-18',
      lastReply: '2025-08-20',
      description: 'Bank withdrawal initiated 3 days ago but amount not credited'
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const [newTicket, setNewTicket] = useState({
    subject: '',
    category: 'General',
    priority: 'Medium',
    description: '',
    email: ''
  });

  const categories = ['General', 'Trading', 'Account', 'Funds', 'Technical', 'Other'];
  const priorities = ['Low', 'Medium', 'High', 'Critical'];
  const statuses = ['All', 'Open', 'In Progress', 'Resolved', 'Closed'];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Open': return <AlertCircle size={16} className="text-warning" />;
      case 'In Progress': return <Clock size={16} className="text-primary" />;
      case 'Resolved': return <CheckCircle size={16} className="text-success" />;
      case 'Closed': return <XCircle size={16} className="text-secondary" />;
      default: return <AlertCircle size={16} className="text-warning" />;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Open': return 'badge bg-warning text-dark';
      case 'In Progress': return 'badge bg-primary';
      case 'Resolved': return 'badge bg-success';
      case 'Closed': return 'badge bg-secondary';
      default: return 'badge bg-warning text-dark';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'Low': return 'text-success';
      case 'Medium': return 'text-warning';
      case 'High': return 'text-danger';
      case 'Critical': return 'text-danger fw-bold';
      default: return 'text-warning';
    }
  };

  const handleCreateTicket = () => {
    if (!newTicket.subject || !newTicket.email || !newTicket.description) {
      alert('Please fill in all required fields');
      return;
    }
    
    const ticket = {
      id: `#TCK-${String(tickets.length + 1).padStart(3, '0')}`,
      subject: newTicket.subject,
      category: newTicket.category,
      priority: newTicket.priority,
      status: 'Open',
      created: new Date().toISOString().split('T')[0],
      lastReply: new Date().toISOString().split('T')[0],
      description: newTicket.description
    };

    setTickets([ticket, ...tickets]);
    sendTicketEmail(ticket, newTicket.email);
    
    setNewTicket({
      subject: '',
      category: 'General',
      priority: 'Medium',
      description: '',
      email: ''
    });
    setShowCreateForm(false);
  };

  const sendTicketEmail = (ticket, email) => {
    console.log('Sending email to:', email);
    console.log('Ticket details:', ticket);
    alert(`Ticket ${ticket.id} created successfully! Confirmation email sent to ${email}`);
  };

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || ticket.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Bootstrap CSS styles
  const bootstrapCSS = `
    <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" rel="stylesheet">
    <style>
      body { background-color: #f8f9fa; }
      .ticket-card { transition: all 0.2s ease; cursor: pointer; }
      .ticket-card:hover { background-color: #f8f9fa; transform: translateY(-1px); box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
      .status-icon { width: 16px; height: 16px; }
      .priority-text { font-weight: 500; }
      .ticket-header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
      .stats-card { background: white; border: 1px solid #dee2e6; }
      .form-floating > label { color: #6c757d; }
      .btn-primary { background: #387adf; border-color: #387adf; }
      .btn-primary:hover { background: #2c5aa0; border-color: #2c5aa0; }
      .navbar-brand { font-weight: 600; }
      .card-hover:hover { box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15); }
    </style>
  `;

  if (selectedTicket) {
    return (
      <>
        <div dangerouslySetInnerHTML={{__html: bootstrapCSS}} />
        <div className="container-fluid py-4" style={{backgroundColor: '#f8f9fa', minHeight: '100vh'}}>
          <div className="container">
            <div className="card shadow-sm">
              <div className="card-header ticket-header d-flex justify-content-between align-items-center">
                <div>
                  <button 
                    onClick={() => setSelectedTicket(null)}
                    className="btn btn-link text-white text-decoration-none p-0 me-3"
                  >
                    ← Back to tickets
                  </button>
                </div>
                <div className="d-flex align-items-center">
                  {getStatusIcon(selectedTicket.status)}
                  <span className={`${getStatusBadgeClass(selectedTicket.status)} ms-2`}>
                    {selectedTicket.status}
                  </span>
                </div>
              </div>
              
              <div className="card-body">
                <h2 className="mb-3">{selectedTicket.subject}</h2>
                <div className="d-flex flex-wrap gap-3 mb-4 text-muted">
                  <span className="badge bg-light text-dark">{selectedTicket.id}</span>
                  <span>{selectedTicket.category}</span>
                  <span className={getPriorityClass(selectedTicket.priority)}>{selectedTicket.priority} Priority</span>
                  <span>Created: {selectedTicket.created}</span>
                </div>
                
                <div className="card bg-light mb-4">
                  <div className="card-body">
                    <h5 className="card-title">Description</h5>
                    <p className="card-text">{selectedTicket.description}</p>
                  </div>
                </div>
                
                <hr />
                
                <h5 className="mb-3">Add Reply</h5>
                <div className="mb-3">
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Type your message here..."
                  ></textarea>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="emailNotify" />
                    <label className="form-check-label" htmlFor="emailNotify">
                      Send email notification
                    </label>
                  </div>
                  <button className="btn btn-primary d-flex align-items-center gap-2">
                    <Send size={16} />
                    Send Reply
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div dangerouslySetInnerHTML={{__html: bootstrapCSS}} />
      <div className="container-fluid py-4" style={{backgroundColor: '#f8f9fa', minHeight: '100vh'}}>
        <div className="container">
          {/* Header */}
          <div className="mb-4">
            <h1 className="display-6 fw-bold mb-2">Support Tickets</h1>
            <p className="text-muted">Manage your support requests and track their progress</p>
          </div>

          {/* Action Bar */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <Search size={16} className="text-muted" />
                    </span>
                    <input
                      type="text"
                      className="form-control border-start-0"
                      placeholder="Search tickets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <Filter size={16} className="text-muted" />
                    </span>
                    <select 
                      className="form-select border-start-0"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      {statuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-5 text-end">
                  <button 
                    onClick={() => setShowCreateForm(true)}
                    className="btn btn-primary d-flex align-items-center gap-2 ms-auto"
                  >
                    <Plus size={16} />
                    Create Ticket
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Create Ticket Form */}
          {showCreateForm && (
            <div className="card shadow-sm mb-4">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Create New Ticket</h5>
                <button 
                  onClick={() => setShowCreateForm(false)}
                  className="btn btn-sm btn-outline-secondary"
                >
                  <XCircle size={16} />
                </button>
              </div>
              <div className="card-body">
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control"
                        id="subject"
                        value={newTicket.subject}
                        onChange={(e) => setNewTicket({...newTicket, subject: e.target.value})}
                        placeholder="Brief description of your issue"
                      />
                      <label htmlFor="subject">Subject *</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        value={newTicket.email}
                        onChange={(e) => setNewTicket({...newTicket, email: e.target.value})}
                        placeholder="your.email@example.com"
                      />
                      <label htmlFor="email">Email *</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <select 
                        className="form-select"
                        id="category"
                        value={newTicket.category}
                        onChange={(e) => setNewTicket({...newTicket, category: e.target.value})}
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      <label htmlFor="category">Category</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <select 
                        className="form-select"
                        id="priority"
                        value={newTicket.priority}
                        onChange={(e) => setNewTicket({...newTicket, priority: e.target.value})}
                      >
                        {priorities.map(priority => (
                          <option key={priority} value={priority}>{priority}</option>
                        ))}
                      </select>
                      <label htmlFor="priority">Priority</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control"
                        id="description"
                        style={{height: '120px'}}
                        value={newTicket.description}
                        onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
                        placeholder="Please provide detailed information about your issue..."
                      ></textarea>
                      <label htmlFor="description">Description *</label>
                    </div>
                  </div>
                </div>
                <div className="d-flex gap-2">
                  <button 
                    onClick={handleCreateTicket}
                    className="btn btn-primary d-flex align-items-center gap-2"
                  >
                    <Send size={16} />
                    Submit Ticket
                  </button>
                  <button 
                    onClick={() => setShowCreateForm(false)}
                    className="btn btn-outline-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tickets List */}
          <div className="card shadow-sm">
            <div className="card-header">
              <h5 className="mb-0">Your Tickets ({filteredTickets.length})</h5>
            </div>
            
            <div className="card-body p-0">
              {filteredTickets.length === 0 ? (
                <div className="text-center py-5">
                  <AlertCircle size={48} className="text-muted mb-3" />
                  <p className="text-muted">No tickets found matching your criteria.</p>
                </div>
              ) : (
                filteredTickets.map((ticket, index) => (
                  <div 
                    key={ticket.id} 
                    className={`ticket-card p-4 ${index !== filteredTickets.length - 1 ? 'border-bottom' : ''}`}
                    onClick={() => setSelectedTicket(ticket)}
                  >
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div className="d-flex align-items-center gap-3">
                        {getStatusIcon(ticket.status)}
                        <h6 className="mb-0 fw-semibold">{ticket.subject}</h6>
                        <span className="badge bg-light text-dark">{ticket.id}</span>
                      </div>
                      <span className={getStatusBadgeClass(ticket.status)}>
                        {ticket.status}
                      </span>
                    </div>
                    <p className="text-muted small mb-3" style={{lineHeight: '1.4'}}>{ticket.description}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center gap-3 small text-muted">
                        <span className="badge bg-secondary">{ticket.category}</span>
                        <span className={getPriorityClass(ticket.priority)}>{ticket.priority}</span>
                        <span>Created: {ticket.created}</span>
                      </div>
                      <div className="d-flex align-items-center gap-1 small text-primary">
                        <Eye size={14} />
                        <span>View Details</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Stats Footer */}
          <div className="row mt-4 g-3">
            <div className="col-6 col-lg-3">
              <div className="card stats-card text-center h-100">
                <div className="card-body">
                  <div className="display-6 fw-bold text-warning">{tickets.filter(t => t.status === 'Open').length}</div>
                  <div className="small text-muted">Open</div>
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="card stats-card text-center h-100">
                <div className="card-body">
                  <div className="display-6 fw-bold text-primary">{tickets.filter(t => t.status === 'In Progress').length}</div>
                  <div className="small text-muted">In Progress</div>
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="card stats-card text-center h-100">
                <div className="card-body">
                  <div className="display-6 fw-bold text-success">{tickets.filter(t => t.status === 'Resolved').length}</div>
                  <div className="small text-muted">Resolved</div>
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="card stats-card text-center h-100">
                <div className="card-body">
                  <div className="display-6 fw-bold text-secondary">{tickets.length}</div>
                  <div className="small text-muted">Total</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
};

export default CreateTicket;

