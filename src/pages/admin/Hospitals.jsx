import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { getAllHospitals, createHospital, updateHospital, deleteHospital } from '../../services/adminService';

const Hospitals = () => {
  const [hospitals, setHospitals] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    address: '',
    phone: '',
    departments: [],
    doctors: [],
    operatingHours: { opening: '09:00', closing: '18:00' },
  });

  const [doctorForm, setDoctorForm] = useState({
    name: '',
    specialization: '',
    maxAppointmentsPerDay: 10,
  });

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {
    try {
      const res = await getAllHospitals();
      setHospitals(res.data.hospitals);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateHospital(editingId, formData);
        toast.success('Hospital updated');
      } else {
        await createHospital(formData);
        toast.success('Hospital created');
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ 
        name: '', 
        location: '', 
        address: '', 
        phone: '', 
        departments: [], 
        doctors: [],
        operatingHours: { opening: '09:00', closing: '18:00' },
      });
      fetchHospitals();
    } catch (error) {
      toast.error('Error saving hospital');
    }
  };

  const handleEdit = (hospital) => {
    setFormData(hospital);
    setEditingId(hospital._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this hospital?')) {
      try {
        await deleteHospital(id);
        toast.success('Hospital deleted');
        fetchHospitals();
      } catch (error) {
        toast.error('Error deleting hospital');
      }
    }
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="container mx-auto max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Hospitals</h1>
            <p className="text-white/70">Manage hospital entities</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="glass px-6 py-3 rounded-xl text-white font-semibold hover:bg-white/20">
            <FiPlus className="inline mr-2" />Add Hospital
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {hospitals.map((hospital, index) => (
            <motion.div key={hospital._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }} className="glass-strong rounded-2xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{hospital.name}</h3>
                  <p className="text-white/70">📍 {hospital.location}</p>
                </div>
                <div className="flex gap-2">
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => handleEdit(hospital)}
                    className="glass p-2 rounded-lg text-blue-400 hover:bg-blue-500/20">
                    <FiEdit2 />
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(hospital._id)}
                    className="glass p-2 rounded-lg text-red-400 hover:bg-red-500/20">
                    <FiTrash2 />
                  </motion.button>
                </div>
              </div>
              <div className="mb-3">
                <div className="text-white/60 text-sm mb-2">Departments:</div>
                <div className="flex flex-wrap gap-2">
                  {hospital.departments?.map((dept, i) => (
                    <span key={i} className="glass px-3 py-1 rounded-lg text-white text-sm">{dept}</span>
                  ))}
                </div>
              </div>
              <div className="mb-3">
                <div className="text-white/60 text-sm mb-2">Doctors: {hospital.doctors?.length || 0}</div>
                <div className="flex flex-wrap gap-2">
                  {hospital.doctors?.slice(0, 3).map((doc, i) => (
                    <span key={i} className="glass px-3 py-1 rounded-lg text-white text-sm">
                      👨‍⚕️ {doc.name}
                    </span>
                  ))}
                  {hospital.doctors?.length > 3 && (
                    <span className="glass px-3 py-1 rounded-lg text-white/50 text-sm">
                      +{hospital.doctors.length - 3} more
                    </span>
                  )}
                </div>
              </div>
              {hospital.phone && <p className="text-white/70 text-sm">📞 {hospital.phone}</p>}
            </motion.div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="glass-strong rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-3xl font-bold text-white mb-6">{editingId ? 'Edit' : 'Add'} Hospital</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Name</label>
                  <input type="text" required value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="input-glass" placeholder="Apollo Hospital" />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Location</label>
                  <input type="text" required value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="input-glass" placeholder="Chennai" />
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
                  <label className="block text-white font-medium mb-2">Departments (comma separated)</label>
                  <input type="text" value={formData.departments?.join(', ')}
                    onChange={(e) => setFormData({...formData, departments: e.target.value.split(',').map(d => d.trim()).filter(Boolean)})}
                    className="input-glass" placeholder="Cardiology, Dentistry, Pediatrics" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white font-medium mb-2">Opening Time</label>
                    <input type="time" value={formData.operatingHours?.opening || '09:00'}
                      onChange={(e) => setFormData({...formData, operatingHours: {...formData.operatingHours, opening: e.target.value}})}
                      className="input-glass" />
                  </div>
                  <div>
                    <label className="block text-white font-medium mb-2">Closing Time</label>
                    <input type="time" value={formData.operatingHours?.closing || '18:00'}
                      onChange={(e) => setFormData({...formData, operatingHours: {...formData.operatingHours, closing: e.target.value}})}
                      className="input-glass" />
                  </div>
                </div>

                {/* Doctors Section */}
                <div className="border-t border-white/20 pt-4 mt-4">
                  <label className="block text-white font-medium mb-3">Doctors</label>
                  
                  {/* Existing Doctors */}
                  {formData.doctors?.map((doctor, idx) => (
                    <div key={idx} className="glass mb-2 p-3 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="text-white font-medium">{doctor.name}</p>
                        <p className="text-white/60 text-sm">{doctor.specialization} • Max {doctor.maxAppointmentsPerDay}/day</p>
                      </div>
                      <button type="button" onClick={() => {
                        const newDoctors = formData.doctors.filter((_, i) => i !== idx);
                        setFormData({...formData, doctors: newDoctors});
                      }} className="text-red-400 hover:text-red-300">
                        <FiTrash2 />
                      </button>
                    </div>
                  ))}

                  {/* Add Doctor Form */}
                  <div className="glass p-4 rounded-lg space-y-3">
                    <input type="text" value={doctorForm.name}
                      onChange={(e) => setDoctorForm({...doctorForm, name: e.target.value})}
                      className="input-glass" placeholder="Doctor Name" />
                    <input type="text" value={doctorForm.specialization}
                      onChange={(e) => setDoctorForm({...doctorForm, specialization: e.target.value})}
                      className="input-glass" placeholder="Specialization (e.g., Cardiology)" />
                    <input type="number" value={doctorForm.maxAppointmentsPerDay}
                      onChange={(e) => setDoctorForm({...doctorForm, maxAppointmentsPerDay: parseInt(e.target.value)})}
                      className="input-glass" placeholder="Max Appointments/Day" min="1" />
                    <button type="button" onClick={() => {
                      if (doctorForm.name && doctorForm.specialization) {
                        setFormData({
                          ...formData,
                          doctors: [...(formData.doctors || []), {...doctorForm}]
                        });
                        setDoctorForm({ name: '', specialization: '', maxAppointmentsPerDay: 10 });
                      }
                    }} className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-lg text-white font-medium">
                      <FiPlus className="inline mr-2" />Add Doctor
                    </button>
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

export default Hospitals;
