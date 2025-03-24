import React from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaSave, FaTimes } from 'react-icons/fa';

const UserDetails = ({ userInfo, editMode, onChange, onSave }) => {
  return (
    <div className="bg-white">
      <form onSubmit={onSave}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-700 border-b pb-2">Personal Information</h3>
            
            <div>
              <label className="block text-sm text-gray-600 mb-1">Full Name</label>
              {editMode ? (
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={userInfo.name}
                    onChange={onChange}
                    className="input-field pl-10"
                    placeholder="Your full name"
                  />
                </div>
              ) : (
                <div className="flex items-center">
                  <FaUser className="text-gray-400 mr-2" />
                  <span className="text-gray-800">{userInfo.name}</span>
                </div>
              )}
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 mb-1">Email Address</label>
              {editMode ? (
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={userInfo.email}
                    onChange={onChange}
                    className="input-field pl-10"
                    placeholder="Your email"
                  />
                </div>
              ) : (
                <div className="flex items-center">
                  <FaEnvelope className="text-gray-400 mr-2" />
                  <span className="text-gray-800">{userInfo.email}</span>
                </div>
              )}
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 mb-1">Phone Number</label>
              {editMode ? (
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaPhone className="text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={userInfo.phone}
                    onChange={onChange}
                    className="input-field pl-10"
                    placeholder="Your phone number"
                  />
                </div>
              ) : (
                <div className="flex items-center">
                  <FaPhone className="text-gray-400 mr-2" />
                  <span className="text-gray-800">{userInfo.phone}</span>
                </div>
              )}
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 mb-1">Address</label>
              {editMode ? (
                <div className="relative">
                  <div className="absolute top-3 left-3 flex items-start pointer-events-none">
                    <FaMapMarkerAlt className="text-gray-400" />
                  </div>
                  <textarea
                    name="address"
                    value={userInfo.address}
                    onChange={onChange}
                    rows={3}
                    className="input-field pl-10"
                    placeholder="Your address"
                  ></textarea>
                </div>
              ) : (
                <div className="flex">
                  <FaMapMarkerAlt className="text-gray-400 mr-2 mt-1" />
                  <span className="text-gray-800">{userInfo.address}</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Preferences */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-700 border-b pb-2">Preferences & Settings</h3>
            
            <div>
              <label className="block text-sm text-gray-600 mb-1">Room Type Preference</label>
              {editMode ? (
                <select
                  name="preferences.roomType"
                  value={userInfo.preferences.roomType}
                  onChange={onChange}
                  className="input-field"
                >
                  <option value="Standard">Standard</option>
                  <option value="Deluxe">Deluxe</option>
                  <option value="Suite">Suite</option>
                  <option value="Premium">Premium</option>
                </select>
              ) : (
                <span className="text-gray-800">{userInfo.preferences.roomType}</span>
              )}
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 mb-1">Special Requests</label>
              {editMode ? (
                <textarea
                  name="preferences.specialRequests"
                  value={userInfo.preferences.specialRequests}
                  onChange={onChange}
                  rows={3}
                  className="input-field"
                  placeholder="Any special requests or preferences"
                ></textarea>
              ) : (
                <span className="text-gray-800">
                  {userInfo.preferences.specialRequests || 'None specified'}
                </span>
              )}
            </div>
            
            <div className="pt-2">
              <label className="flex items-center">
                {editMode ? (
                  <input
                    type="checkbox"
                    name="preferences.newsletter"
                    checked={userInfo.preferences.newsletter}
                    onChange={onChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                ) : (
                  <div className={`h-4 w-4 rounded border ${userInfo.preferences.newsletter ? 'bg-primary-600 border-primary-600' : 'bg-white border-gray-300'} mr-2`}>
                    {userInfo.preferences.newsletter && (
                      <svg className="h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                )}
                <span className="ml-2 text-sm text-gray-700">
                  Subscribe to newsletter for special offers
                </span>
              </label>
            </div>
            
            <div className="pt-1">
              <label className="flex items-center">
                {editMode ? (
                  <input
                    type="checkbox"
                    name="preferences.notifications"
                    checked={userInfo.preferences.notifications}
                    onChange={onChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                ) : (
                  <div className={`h-4 w-4 rounded border ${userInfo.preferences.notifications ? 'bg-primary-600 border-primary-600' : 'bg-white border-gray-300'} mr-2`}>
                    {userInfo.preferences.notifications && (
                      <svg className="h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                )}
                <span className="ml-2 text-sm text-gray-700">
                  Receive notifications about booking status
                </span>
              </label>
            </div>
          </div>
        </div>
        
        {/* Save/Cancel Buttons */}
        {editMode && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-end mt-8 space-x-4"
          >
            <button
              type="button"
              onClick={() => onChange({ target: { name: 'editMode', value: false } })}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <FaTimes className="mr-2 -ml-1" />
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
            >
              <FaSave className="mr-2 -ml-1" />
              Save Changes
            </button>
          </motion.div>
        )}
      </form>
    </div>
  );
};

export default UserDetails;
