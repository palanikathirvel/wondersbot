import React, { useState, useEffect } from 'react';
import { X, Plus, Calendar, Clock, User, Phone, Mail, DollarSign } from 'lucide-react';

// Sample data for doctors
const doctors = [
    { id: 1, name: 'George William' },
    { id: 2, name: 'Helen Jones' },
    { id: 3, name: 'Kofi Owusu Boahene' },
    { id: 4, name: 'Akwasi Owusu' },
    { id: 5, name: 'Samuel Mensah' },
    { id: 6, name: 'Kofi Boahene' },
    { id: 7, name: 'Abena Okyere-Manu' }
];

// Sample existing patients
const existingPatients = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '233 123 456 789' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '233 987 654 321' },
    { id: 3, name: 'Robert Brown', email: 'robert@example.com', phone: '233 555 123 456' }
];

const AppointmentBookingModal = ({ isOpen, onClose, onSave }) => {
    const [activeTab, setActiveTab] = useState('select'); // 'select' or 'new'
    const [formData, setFormData] = useState({
        // Patient Selection
        selectedPatient: '',

        // New Patient Data
        patientName: '',
        gender: '',
        email: '',
        phone: '233',

        // Appointment Details
        date: '',
        timeRange: '09:00 AM - 10:00 AM',
        doctor: '',
        appointmentPriority: '',
        liveConsultant: '',
        status: '',
        nurse: '',

        // IDs and Payment
        caseId: 'CAS1779344205',
        encounterId: 'ENC1779344205',
        paymentMode: 'Cash',
        paymentStatus: ''
    });

    // Generate random case and encounter IDs
    useEffect(() => {
        const generateId = () => Math.floor(Math.random() * 10000000000);
        setFormData(prev => ({
            ...prev,
            caseId: `CAS${generateId()}`,
            encounterId: `ENC${generateId()}`
        }));
    }, []);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handlePatientSelect = (patientId) => {
        const patient = existingPatients.find(p => p.id === parseInt(patientId));
        if (patient) {
            setFormData(prev => ({
                ...prev,
                selectedPatient: patientId,
                patientName: patient.name,
                email: patient.email,
                phone: patient.phone
            }));
        }
    };

    const handleSubmit = () => {
        // Validate required fields
        if (!formData.patientName || !formData.date || !formData.doctor) {
            alert('Please fill in all required fields');
            return;
        }

        onSave(formData);
        onClose();
    };

    const timeRanges = [
        '09:00 AM - 10:00 AM',
        '10:00 AM - 11:00 AM',
        '11:00 AM - 12:00 PM',
        '12:00 PM - 01:00 PM',
        '01:00 PM - 02:00 PM',
        '02:00 PM - 03:00 PM',
        '03:00 PM - 04:00 PM',
        '04:00 PM - 05:00 PM'
    ];

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="bg-blue-500 text-white p-4 rounded-t-lg flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                        {/* Patient Selection Tabs */}
                        <div className="flex bg-blue-400 rounded">
                            <button
                                onClick={() => setActiveTab('select')}
                                className={`px-4 py-2 rounded-l text-sm font-medium ${activeTab === 'select'
                                        ? 'bg-white text-blue-500'
                                        : 'text-white hover:bg-blue-600'
                                    }`}
                            >
                                Select Patient
                            </button>
                            <button
                                onClick={() => setActiveTab('new')}
                                className={`px-4 py-2 rounded-r text-sm font-medium flex items-center ${activeTab === 'new'
                                        ? 'bg-white text-blue-500'
                                        : 'text-white hover:bg-blue-600'
                                    }`}
                            >
                                <Plus className="w-4 h-4 mr-1" />
                                Add New Patient
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="text-white hover:text-gray-200 transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Patient Selection Section */}
                    {activeTab === 'select' ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Select Patient
                                </label>
                                <select
                                    value={formData.selectedPatient}
                                    onChange={(e) => handlePatientSelect(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">Select Patient</option>
                                    {existingPatients.map(patient => (
                                        <option key={patient.id} value={patient.id}>
                                            {patient.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <button
                                    onClick={() => setActiveTab('new')}
                                    className="w-full flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors mt-6"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    New Patient
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <h3 className="text-lg font-semibold text-blue-800 mb-4">Add New Patient</h3>
                            {/* New patient form will be shown below */}
                        </div>
                    )}

                    {/* Appointment Details Form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Date <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type="date"
                                    value={formData.date}
                                    onChange={(e) => handleInputChange('date', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                                <Calendar className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                            </div>
                        </div>

                        {/* Time Range */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Time Range <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <select
                                    value={formData.timeRange}
                                    onChange={(e) => handleInputChange('timeRange', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    {timeRanges.map(time => (
                                        <option key={time} value={time}>{time}</option>
                                    ))}
                                </select>
                                <Clock className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                            </div>
                        </div>

                        {/* Patient Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Patient Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={formData.patientName}
                                    onChange={(e) => handleInputChange('patientName', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter patient name"
                                    required
                                />
                                <User className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                            </div>
                        </div>

                        {/* Gender */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Gender
                            </label>
                            <select
                                value={formData.gender}
                                onChange={(e) => handleInputChange('gender', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter email address"
                                />
                                <Mail className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                            </div>
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phone <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <select
                                    value="233"
                                    className="absolute left-0 top-0 h-full px-3 border-r border-gray-300 bg-gray-50 text-sm rounded-l-md"
                                    style={{ width: '80px' }}
                                >
                                    <option value="233">233 (Ghana)</option>
                                    <option value="1">1 (US)</option>
                                    <option value="44">44 (UK)</option>
                                </select>
                                <input
                                    type="tel"
                                    value={formData.phone.replace('233', '')}
                                    onChange={(e) => handleInputChange('phone', '233' + e.target.value)}
                                    className="w-full pl-20 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="123 456 789"
                                />
                                <Phone className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                            </div>
                        </div>

                        {/* Doctor */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Doctor <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={formData.doctor}
                                onChange={(e) => handleInputChange('doctor', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                required
                            >
                                <option value="">Select Doctor</option>
                                {doctors.map(doctor => (
                                    <option key={doctor.id} value={doctor.name}>
                                        {doctor.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Appointment Priority */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Appointment Priority
                            </label>
                            <select
                                value={formData.appointmentPriority}
                                onChange={(e) => handleInputChange('appointmentPriority', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">--Select--</option>
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                                <option value="Emergency">Emergency</option>
                            </select>
                        </div>

                        {/* Live Consultant */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Live Consultant (On Video Conference) <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={formData.liveConsultant}
                                onChange={(e) => handleInputChange('liveConsultant', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">--Select--</option>
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Status
                            </label>
                            <select
                                value={formData.status}
                                onChange={(e) => handleInputChange('status', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">--Select--</option>
                                <option value="Scheduled">Scheduled</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>

                        {/* Nurse */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nurse
                            </label>
                            <input
                                type="text"
                                value={formData.nurse}
                                onChange={(e) => handleInputChange('nurse', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter nurse name"
                            />
                        </div>
                    </div>

                    {/* IDs and Payment Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-gray-50 p-4 rounded-lg">
                        {/* Case ID */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Case ID
                            </label>
                            <input
                                type="text"
                                value={formData.caseId}
                                onChange={(e) => handleInputChange('caseId', e.target.value)}
                                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                readOnly
                            />
                        </div>

                        {/* Encounter ID */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Encounter ID
                            </label>
                            <input
                                type="text"
                                value={formData.encounterId}
                                onChange={(e) => handleInputChange('encounterId', e.target.value)}
                                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                readOnly
                            />
                        </div>

                        {/* Payment Mode */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Payment Mode
                            </label>
                            <div className="relative">
                                <select
                                    value={formData.paymentMode}
                                    onChange={(e) => handleInputChange('paymentMode', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="Cash">Cash</option>
                                    <option value="Credit Card">Credit Card</option>
                                    <option value="Debit Card">Debit Card</option>
                                    <option value="Mobile Money">Mobile Money</option>
                                    <option value="Bank Transfer">Bank Transfer</option>
                                    <option value="Insurance">Insurance</option>
                                </select>
                                <DollarSign className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                            </div>
                        </div>

                        {/* Payment Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Payment Status
                            </label>
                            <select
                                value={formData.paymentStatus}
                                onChange={(e) => handleInputChange('paymentStatus', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">--Select--</option>
                                <option value="Paid">Paid</option>
                                <option value="Pending">Pending</option>
                                <option value="Partial">Partial</option>
                                <option value="Overdue">Overdue</option>
                            </select>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-4 pt-4 border-t">
                        <button
                            onClick={onClose}
                            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSubmit}
                            className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                        >
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default AppointmentBookingModal;