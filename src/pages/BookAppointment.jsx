import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  getServiceTypes,
  getEntitiesByCategory,
  getAvailableSlots,
  createAppointment,
} from '../services/appointmentService';
import { FaHospital, FaUniversity, FaCut, FaCalendar, FaClock, FaUser, FaCheckCircle, FaRobot } from 'react-icons/fa';
import AIChatWidget from '../components/AIChatWidget';

const BookAppointment = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form data
  const [category, setCategory] = useState('');
  const [entities, setEntities] = useState([]);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [serviceProviders, setServiceProviders] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState('');
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [slots, setSlots] = useState([]);
  const [smartSlots, setSmartSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [priority, setPriority] = useState('normal');

  // Load entities when category is selected
  useEffect(() => {
    if (category) {
      loadEntities();
    }
  }, [category]);

  // Load service providers when entity is selected
  useEffect(() => {
    if (selectedEntity) {
      loadServiceProviders();
    }
  }, [selectedEntity]);

  // Load slots when provider and date are selected
  useEffect(() => {
    if (selectedEntity && selectedProvider && selectedDate) {
      loadAvailableSlots();
    }
  }, [selectedProvider, selectedDate]);

  const loadEntities = async () => {
    setLoading(true);
    try {
      const response = await getEntitiesByCategory(category);
      if (response.success) {
        setEntities(response.entities);
        if (response.entities.length === 0) {
          toast.info(`No ${category.toLowerCase()}s available. Please contact admin.`);
        }
      }
    } catch (error) {
      console.error('Load Entities Error:', error);
      toast.error('Failed to load entities');
    } finally {
      setLoading(false);
    }
  };

  const loadServiceProviders = () => {
    if (category === 'Hospital') {
      setServiceProviders(selectedEntity.doctors || []);
      setServices(selectedEntity.departments || []);
    } else if (category === 'Salon') {
      setServiceProviders(selectedEntity.stylists || []);
      setServices(selectedEntity.services || []);
    } else if (category === 'Bank') {
      setServiceProviders([]);
      setServices(selectedEntity.services || []);
    }
  };

  const loadAvailableSlots = async () => {
    setLoading(true);
    try {
      const response = await getAvailableSlots({
        entityId: selectedEntity._id,
        serviceProvider: selectedProvider,
        date: selectedDate,
        category,
      });

      if (response.success) {
        setSlots(response.slots || []);
        setSmartSlots(response.smartRecommendations?.suggestedSlots || []);
      } else if (response.fullyBooked) {
        toast.warning(response.message);
        setSlots([]);
        setSmartSlots([]);
      }
    } catch (error) {
      console.error('Load Slots Error:', error);
      toast.error('Failed to load available slots');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!category || !selectedEntity || !selectedService || !selectedDate) {
      toast.error('Please fill all required fields');
      return;
    }

    if ((category === 'Hospital' || category === 'Salon') && !selectedProvider) {
      toast.error('Please select a service provider');
      return;
    }

    if (selectedSlot === '') {
      toast.error('Please select a time slot');
      return;
    }

    setLoading(true);
    try {
      const appointmentData = {
        category,
        entityId: selectedEntity._id,
        entityName: selectedEntity.name,
        serviceType: selectedService,
        serviceProvider: selectedProvider || 'General',
        slotTime: selectedSlot,
        appointmentDate: selectedDate,
        priority,
      };

      const response = await createAppointment(appointmentData);

      if (response.success) {
        toast.success('Appointment booked successfully! 🎉');
        navigate('/my-appointments');
      } else {
        toast.error(response.message || 'Booking failed');
      }
    } catch (error) {
      console.error('Booking Error:', error);
      toast.error(error.response?.data?.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Hospital': return <FaHospital className="text-red-500 text-3xl" />;
      case 'Bank': return <FaUniversity className="text-blue-500 text-3xl" />;
      case 'Salon': return <FaCut className="text-purple-500 text-3xl" />;
      default: return null;
    }
  };

  const getSlotClass = (slot) => {
    if (!slot.available) return 'bg-gray-200 text-gray-400 cursor-not-allowed';
    if (slot.expectedWait === 'Low') return 'bg-green-100 border-green-500 text-green-700 hover:bg-green-200';
    if (slot.expectedWait === 'Medium') return 'bg-yellow-100 border-yellow-500 text-yellow-700 hover:bg-yellow-200';
    return 'bg-red-100 border-red-500 text-red-700 hover:bg-red-200';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Book Smart Appointment</h1>
          <p className="text-gray-600">AI-powered slot recommendations for optimal experience</p>

          {/* Progress Steps */}
          <div className="mt-6 flex items-center justify-between">
            {[
              { num: 1, label: 'Category' },
              { num: 2, label: 'Entity' },
              { num: 3, label: 'Service' },
              { num: 4, label: 'Date & Time' },
              { num: 5, label: 'Confirm' },
            ].map((s) => (
              <div key={s.num} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= s.num ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {s.num}
                </div>
                <span className="ml-2 text-sm font-medium text-gray-700 hidden md:block">{s.label}</span>
                {s.num < 5 && <div className="w-12 h-1 bg-gray-300 mx-2 hidden md:block"></div>}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Select Category */}
        {step === 1 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Step 1: Select Category</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['Hospital', 'Bank', 'Salon'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setCategory(cat);
                    setStep(2);
                  }}
                  className="border-2 border-gray-300 rounded-lg p-8 hover:border-blue-500 hover:shadow-lg transition-all text-center"
                >
                  <div className="flex justify-center mb-4">{getCategoryIcon(cat)}</div>
                  <h3 className="text-xl font-bold text-gray-800">{cat}</h3>
                  <p className="text-gray-600 text-sm mt-2">
                    {cat === 'Hospital' && 'Medical consultation'}
                    {cat === 'Bank' && 'Banking services'}
                    {cat === 'Salon' && 'Beauty & grooming'}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Entity */}
        {step === 2 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Step 2: Select {category}
            </h2>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 mx-auto"></div>
              </div>
            ) : entities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {entities.map((entity) => (
                  <button
                    key={entity._id}
                    onClick={() => {
                      setSelectedEntity(entity);
                      setStep(3);
                    }}
                    className="border-2 border-gray-300 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg transition-all text-left"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1">{getCategoryIcon(category)}</div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800">{entity.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">📍 {entity.location}</p>
                        {entity.address && (
                          <p className="text-gray-500 text-xs mt-1">{entity.address}</p>
                        )}
                        <div className="mt-3 text-xs text-gray-500">
                          {category === 'Hospital' && `${entity.doctors?.length || 0} Doctors`}
                          {category === 'Salon' && `${entity.stylists?.length || 0} Stylists`}
                          {category === 'Bank' && `${entity.services?.length || 0} Services`}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No {category.toLowerCase()}s available</p>
              </div>
            )}
            <button
              onClick={() => setStep(1)}
              className="mt-6 px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              ← Back
            </button>
          </div>
        )}

        {/* Step 3: Select Service & Provider */}
        {step === 3 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Step 3: Select Service & Provider</h2>

            {/* Service Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Service *
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose a service...</option>
                {services.map((service, idx) => (
                  <option key={idx} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            {/* Provider Selection (For Hospital & Salon) */}
            {(category === 'Hospital' || category === 'Salon') && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select {category === 'Hospital' ? 'Doctor' : 'Stylist'} *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {serviceProviders.map((provider) => (
                    <button
                      key={provider._id}
                      onClick={() => setSelectedProvider(provider.name)}
                      className={`border-2 rounded-lg p-4 text-left transition-all ${
                        selectedProvider === provider.name
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-300 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FaUser className="text-blue-600 text-xl" />
                        <div>
                          <h4 className="font-semibold text-gray-800">{provider.name}</h4>
                          <p className="text-sm text-gray-600">{provider.specialization}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            Max {provider.maxAppointmentsPerDay}/day
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Priority Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority Level
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="normal">Normal</option>
                <option value="senior">Senior Citizen</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep(4)}
                disabled={!selectedService || ((category === 'Hospital' || category === 'Salon') && !selectedProvider)}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Select Date & Time */}
        {step === 4 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Step 4: Select Date & Time</h2>

            {/* Date Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <FaCalendar /> Select Date *
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Time Slots with AI Recommendations */}
            {selectedDate && (
              <div>
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading available slots...</p>
                  </div>
                ) : smartSlots.length > 0 ? (
                  <>
                    {/* AI Recommended Slots */}
                    <div className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <FaRobot className="text-purple-600" />
                        🤖 AI Recommended Slots (Best Times)
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {smartSlots.slice(0, 6).map((slot) => (
                          <button
                            key={slot.time}
                            onClick={() => setSelectedSlot(slot.time)}
                            disabled={!slot.available}
                            className={`border-2 rounded-lg p-3 transition-all ${
                              selectedSlot === slot.time
                                ? 'border-blue-600 bg-blue-100'
                                : getSlotClass(slot)
                            }`}
                          >
                            <div className="flex items-center justify-center gap-2 mb-1">
                              <FaClock className="text-sm" />
                              <span className="font-bold">{slot.time}</span>
                            </div>
                            <div className="text-xs">
                              {slot.available ? (
                                <>
                                  <p className="font-semibold">{slot.expectedWait} Wait</p>
                                  <p>~{slot.waitMinutes} min</p>
                                </>
                              ) : (
                                <p>Booked</p>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-gray-600 mt-3">
                        💡 Green = Best times, Yellow = Moderate, Red = Rush hour
                      </p>
                    </div>

                    {/* All Available Slots */}
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">All Available Slots</h3>
                      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-64 overflow-y-auto">
                        {slots.map((slot) => (
                          <button
                            key={slot.time}
                            onClick={() => setSelectedSlot(slot.time)}
                            disabled={!slot.available}
                            className={`border rounded-lg p-2 text-sm transition-all ${
                              selectedSlot === slot.time
                                ? 'border-blue-600 bg-blue-100 font-bold'
                                : slot.available
                                ? 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">
                      {slots.length === 0 ? 'All slots fully booked for this date. Try another date.' : 'Select a date to view available slots'}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setStep(3)}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep(5)}
                disabled={!selectedSlot}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Confirm Booking */}
        {step === 5 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <FaCheckCircle className="text-green-600" />
              Step 5: Confirm Your Booking
            </h2>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="font-semibold text-gray-800">{category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">{category} Name</p>
                  <p className="font-semibold text-gray-800">{selectedEntity?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Service</p>
                  <p className="font-semibold text-gray-800">{selectedService}</p>
                </div>
                {selectedProvider && (
                  <div>
                    <p className="text-sm text-gray-600">Provider</p>
                    <p className="font-semibold text-gray-800">{selectedProvider}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-semibold text-gray-800">
                    {new Date(selectedDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Time</p>
                  <p className="font-semibold text-gray-800">{selectedSlot}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Priority</p>
                  <p className="font-semibold text-gray-800 capitalize">{priority}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(4)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                ← Back
              </button>
              <button
                onClick={handleBooking}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-white"></div>
                    Booking...
                  </>
                ) : (
                  <>
                    <FaCheckCircle />
                    Confirm Booking
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* AI Chat Widget */}
      <AIChatWidget />
    </div>
  );
};

export default BookAppointment;
