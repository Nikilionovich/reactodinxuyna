import React from 'react';

export const UserCardComponent = ( {avatarUrl,name,email} ) => {
  return (
    <div className="user-card">
      <img src={avatarUrl} alt={name} className="user-avatar" />
      <div className="user-info">
        <h4>{name}</h4>
        <p>{email}</p>
      </div>
    </div>
  );
};