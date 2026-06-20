import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { getAllBanks, createBank, updateBank, deleteBank } from '../../services/adminService';

const Banks = () => {
  const [banks, setBanks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', location: '', address: '', phone: '',
    services: ['Account Opening', 'Loan Processing', 'General Banking'],
    counters: 5,
    maxAppointmentsPerDay: 50,
  });

  useEffect(() => {
    fetchBanks();
  }, []);

  const fetchBanks = async () => {
    try {
      const res = await getAllBanks();
      setBanks(res.data.banks);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Prepare data for backend
      const dataToSend = {
        ...formData,
        counters: formData.counters ? Array.from({ length: parseInt(formData.counters) }, (_, i) => ({
          counterNumber: i + 1,
          serviceType: 'General',
          operatorName: '',
          status: 'available',
        })) : [],
        services: Array.isArray(formData.services) ? formData.services : [],
      };

      if (editingId) {
        await updateBank(editingId, dataToSend);
        toast.success('Bank updated');
      } else {
        await createBank(dataToSend);
        toast.success('Bank created');
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ 
        name: '', 
        location: '', 
        address: '', 
        phone: '', 
        services: ['Account Opening', 'Loan Processing', 'General Banking'],
        counters: 5,
        maxAppointmentsPerDay: 50,
      });
      fetchBanks();
    } catch (error) {
      console.error('Save Bank Error:', error);
      toast.error(error.response?.data?.message || 'Error saving bank');
    }
  };

  const handleEdit = (bank) => {
    setFormData({
      ...bank,
      counters: bank.counters?.length || 5,
    });
    setEditingId(bank._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this bank?')) {
      try {
        await deleteBank(id);
        toast.success('Bank deleted');
        fetchBanks();
      } catch (error) {
        toast.error('Error deleting bank');
      }
    }
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="container mx-auto max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Banks</h1>
            <p className="text-white/70">Manage bank entities</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="glass px-6 py-3 rounded-xl text-white font-semibold hover:bg-white/20">
            <FiPlus className="inline mr-2" />Add Bank
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {banks.map((bank, index) => (
            <motion.div key={bank._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }} className="glass-strong rounded-2xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{bank.name}</h3>
                  <p className="text-white/70">📍 {bank.location}</p>
                </div>
                <div className="flex gap-2">
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => handleEdit(bank)}
                    className="glass p-2 rounded-lg text-blue-400 hover:bg-blue-500/20">
                    <FiEdit2 />
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(bank._id)}
                    className="glass p-2 rounded-lg text-red-400 hover:bg-red-500/20">
                    <FiTrash2 />
                  </motion.button>
                </div>
              </div>
              <div className="mb-3">
                <div className="text-white/60 text-sm mb-2">Services:</div>
                <div className="flex flex-wrap gap-2">
                  {bank.services?.map((service, i) => (
                    <span key={i} className="glass px-3 py-1 rounded-lg text-white text-sm">{service}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 text-white/70 text-sm">
                <span>🏢 {bank.counters?.length || 0} Counters</span>
                <span>📅 {bank.maxAppointmentsPerDay || 50} Max/Day</span>
              </div>
              {bank.phone && <p className="text-white/70 text-sm mt-2">📞 {bank.phone}</p>}
            </motion.div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="glass-strong rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-3xl font-bold text-white mb-6">{editingId ? 'Edit' : 'Add'} Bank</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Name</label>
                  <input type="text" required value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="input-glass" placeholder="State Bank of India" />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Location</label>
                  <input type="text" required value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="input-glass" placeholder="Mumbai" />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Address</label>
                  <input type="text" value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="input-glass" placeholder="123 Main St" />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Phone</label>
                  <input type="tel" value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="input-glass" placeholder="+91 1234567890" />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Services (comma separated)</label>
                  <input type="text" value={formData.services?.join(', ')}
                    onChange={(e) => setFormData({...formData, services: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                    className="input-glass" placeholder="Account Opening, Loan Processing, General Banking" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white font-medium mb-2">Counters</label>
                    <input type="number" min="1" required value={formData.counters}
                      onChange={(e) => setFormData({...formData, counters: parseInt(e.target.value)})}
                      className="input-glass" />
                  </div>
                  <div>
                    <label className="block text-white font-medium mb-2">Max Appointments/Day</label>
                    <input type="number" min="1" required value={formData.maxAppointmentsPerDay}
                      onChange={(e) => setFormData({...formData, maxAppointmentsPerDay: parseInt(e.target.value)})}
                      className="input-glass" />
                  </div>
                </div>
                <div className="flex gap-4">
                  <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 py-3 rounded-xl text-white font-bold">
                    Save
                  </motion.button>
                  <motion.button type="button" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    onClick={() => { setShowModal(false); setEditingId(null); }}
                    className="flex-1 glass py-3 rounded-xl text-white font-bold hover:bg-white/20">
                    Cancel
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Banks;
