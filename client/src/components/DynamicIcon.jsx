import React from 'react';
import * as FaIcons from 'react-icons/fa';

const DynamicIcon = ({ iconName, className = '', size = 24 }) => {
    const IconComponent = FaIcons[iconName] || FaIcons.FaDollarSign;
    
    return <IconComponent className={className} size={size} />;
};

export default DynamicIcon;