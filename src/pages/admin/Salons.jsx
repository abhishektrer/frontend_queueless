import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiScissors } from 'react-icons/fi';
import { getAllSalons, createSalon, updateSalon, deleteSalon } from '../../services/adminService';

const Salons = () => {
  const [salons, setSalons] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', location: '', address: '', phone: '',
    services: ['Haircut', 'Hair Coloring', 'Styling', 'Spa Treatment'],
    stylists: [
      { name: 'Alex', specialization: 'Hair Styling', maxAppointmentsPerDay: 12 },
      { name: 'Maya', specialization: 'Hair Coloring', maxAppointmentsPerDay: 10 },
    ],
  });

  useEffect(() => {
    fetchSalons();
  }, []);

  const fetchSalons = async () => {
    try {
      const res = await getAllSalons();
      setSalons(res.data.salons);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateSalon(editingId, formData);
        toast.success('Salon updated');
      } else {
        await createSalon(formData);
        toast.success('Salon created');
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ name: '', location: '', address: '', phone: '', services: [], stylists: [] });
      fetchSalons();
    } catch (error) {
      toast.error('Error saving salon');
    }
  };

  const handleEdit = (salon) => {
    setFormData(salon);
    setEditingId(salon._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this salon?')) {
      try {
        await deleteSalon(id);
        toast.success('Salon deleted');
        fetchSalons();
      } catch (error) {
        toast.error('Error deleting salon');
      }
    }
  };

  const addStylist = () => {
    setFormData({
      ...formData,
      stylists: [...formData.stylists, { name: '', specialization: '', maxAppointmentsPerDay: 10 }]
    });
  };

  const removeStylist = (index) => {
    const newStylists = formData.stylists.filter((_, i) => i !== index);
    setFormData({ ...formData, stylists: newStylists });
  };

  const updateStylist = (index, field, value) => {
    const newStylists = [...formData.stylists];
    newStylists[index][field] = field === 'maxAppointmentsPerDay' ? parseInt(value) : value;
    setFormData({ ...formData, stylists: newStylists });
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="container mx-auto max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Salons</h1>
            <p className="text-white/70">Manage salon entities</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="glass px-6 py-3 rounded-xl text-white font-semibold hover:bg-white/20">
            <FiPlus className="inline mr-2" />Add Salon
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {salons.map((salon, index) => (
            <motion.div key={salon._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }} className="glass-strong rounded-2xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{salon.name}</h3>
                  <p className="text-white/70">📍 {salon.location}</p>
                </div>
                <div className="flex gap-2">
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => handleEdit(salon)}
                    className="glass p-2 rounded-lg text-blue-400 hover:bg-blue-500/20">
                    <FiEdit2 />
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(salon._id)}
                    className="glass p-2 rounded-lg text-red-400 hover:bg-red-500/20">
                    <FiTrash2 />
                  </motion.button>
                </div>
              </div>
              <div className="mb-3">
                <div className="text-white/60 text-sm mb-2">Services:</div>
                <div className="flex flex-wrap gap-2">
                  {salon.services?.map((service, i) => (
                    <span key={i} className="glass px-3 py-1 rounded-lg text-white text-sm">{service}</span>
                  ))}
                </div>
              </div>
              <div className="mb-3">
                <div className="text-white/60 text-sm mb-2">Stylists:</div>
                <div className="space-y-2">
                  {salon.stylists?.map((stylist, i) => (
                    <div key={i} className="glass px-3 py-2 rounded-lg">
                      <div className="flex items-center gap-2">
                        <FiScissors className="text-purple-400" />
                        <span className="text-white font-semibold">{stylist.name}</span>
                        <span className="text-white/60 text-sm">• {stylist.specialization}</span>
                      </div>
                      <div className="text-white/50 text-xs mt-1">Max: {stylist.maxAppointmentsPerDay} appointments/day</div>
                    </div>
                  ))}
                </div>
              </div>
              {salon.phone && <p className="text-white/70 text-sm">📞 {salon.phone}</p>}
            </motion.div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="glass-strong rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-3xl font-bold text-white mb-6">{editingId ? 'Edit' : 'Add'} Salon</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Name</label>
                  <input type="text" required value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="input-glass" placeholder="Glamour Studio" />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Location</label>
                  <input type="text" required value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="input-glass" placeholder="Bangalore" />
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
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-white font-medium">Stylists</label>
                    <motion.button type="button" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      onClick={addStylist}
                      className="glass px-3 py-1 rounded-lg text-white text-sm hover:bg-white/20">
                      <FiPlus className="inline mr-1" />Add Stylist
                    </motion.button>
                  </div>
                  <div className="space-y-3">
                    {formData.stylists.map((stylist, index) => (
                      <div key={index} className="glass p-3 rounded-lg space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-white text-sm">Stylist {index + 1}</span>
                          <button type="button" onClick={() => removeStylist(index)}
                            className="text-red-400 hover:text-red-300">
                            <FiTrash2 />
                          </button>
                        </div>
                        <input type="text" required value={stylist.name}
                          onChange={(e) => updateStylist(index, 'name', e.target.value)}
                          className="input-glass text-sm" placeholder="Stylist Name" />
                        <input type="text" required value={stylist.specialization}
                          onChange={(e) => updateStylist(index, 'specialization', e.target.value)}
                          className="input-glass text-sm" placeholder="Specialization" />
                        <input type="number" min="1" required value={stylist.maxAppointmentsPerDay}
                          onChange={(e) => updateStylist(index, 'maxAppointmentsPerDay', e.target.value)}
                          className="input-glass text-sm" placeholder="Max Appointments/Day" />
                      </div>
                    ))}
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

export default Salons;
