import React from 'react';
import { UserCardComponent } from './UserCardComponent';

export const UserListComponent = ( props) => {
  return (
    <div className="user-list">
      <UserCardComponent {avatarUrl=props[0].avatarUrl} />
      <UserCardComponent props[1] />
      <UserCardComponent user={props[2]} />
    </div>
  );
};