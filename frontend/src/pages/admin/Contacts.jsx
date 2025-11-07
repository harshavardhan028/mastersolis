import { useEffect, useState } from 'react';
import { adminApi } from '../../lib/api';
import { CardLoader } from '../../components/ui/Loader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';

export const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = () => {
    setLoading(true);
    adminApi.getContacts()
      .then(res => {
        setContacts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleView = (contact) => {
    setSelectedContact(contact);
    setShowModal(true);
  };

  const handleStatusUpdate = async (contactId, status) => {
    try {
      await adminApi.updateContactStatus(contactId, status);
      setToast({ type: 'success', message: 'Status updated successfully' });
      loadContacts();
      if (selectedContact && selectedContact._id === contactId) {
        setSelectedContact({ ...selectedContact, status });
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to update status' });
    }
  };

  const handleDeleteClick = (contact) => {
    setContactToDelete(contact);
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    if (!contactToDelete) return;

    try {
      await adminApi.deleteContact(contactToDelete._id);
      setToast({ type: 'success', message: 'Contact deleted successfully' });
      setShowDeleteConfirm(false);
      setContactToDelete(null);
      if (selectedContact && selectedContact._id === contactToDelete._id) {
        setShowModal(false);
        setSelectedContact(null);
      }
      loadContacts();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete contact' });
      setShowDeleteConfirm(false);
    }
  };

  const statusColors = {
    new: 'bg-blue-100 text-blue-800',
    responded: 'bg-green-100 text-green-800',
    archived: 'bg-gray-100 text-gray-800',
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <CardLoader message="Loading contacts..." />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Contact Submissions</h1>
      </div>

      {contacts.length === 0 ? (
        <Card>
          <p className="text-center text-gray-500">No contact submissions yet</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {contacts.map((contact) => (
            <Card key={contact._id} hover={false}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{contact.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[contact.status]}`}>
                      {contact.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{contact.email}</p>
                  <p className="text-gray-700 mb-2 line-clamp-2">{contact.message}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(contact.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleView(contact)}>
                    View
                  </Button>
                  <Button variant="danger" onClick={() => handleDeleteClick(contact)}>
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Contact Detail Modal */}
      {selectedContact && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={`Contact from ${selectedContact.name}`}
        >
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Contact Information</h3>
              <p><strong>Name:</strong> {selectedContact.name}</p>
              <p><strong>Email:</strong> {selectedContact.email}</p>
              <p><strong>Date:</strong> {new Date(selectedContact.createdAt).toLocaleString()}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Message</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{selectedContact.message}</p>
            </div>

            {selectedContact.aiReply && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">AI Auto-Reply Sent</h3>
                <p className="text-gray-700">{selectedContact.aiReply}</p>
              </div>
            )}

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Status</h3>
              <select
                value={selectedContact.status}
                onChange={(e) => handleStatusUpdate(selectedContact._id, e.target.value)}
                className="input-field"
              >
                <option value="new">New</option>
                <option value="responded">Responded</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="flex gap-2 pt-4">
              <Button variant="danger" onClick={() => handleDeleteClick(selectedContact)}>
                Delete Contact
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {contactToDelete && (
        <Modal
          isOpen={showDeleteConfirm}
          onClose={() => setShowDeleteConfirm(false)}
          title="Confirm Delete"
        >
          <div className="space-y-4">
            <p>Are you sure you want to delete the contact from <strong>{contactToDelete.name}</strong>?</p>
            <p className="text-sm text-gray-600">This action cannot be undone.</p>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDeleteConfirm}>
                Delete
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};
