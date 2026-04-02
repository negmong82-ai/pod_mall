import React from 'react';

const AuthInput = ({ icon: Icon, type = 'text', name, placeholder, value, onChange, required = false }) => (
  <div className="input-group">
    {Icon && <Icon size={18} className="input-icon" />}
    <input 
      type={type} 
      name={name} 
      placeholder={placeholder} 
      value={value}
      onChange={onChange} 
      required={required} 
    />
  </div>
);

export default AuthInput;
