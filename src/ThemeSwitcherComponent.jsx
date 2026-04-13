import React from 'react';

export const ThemeSwitcherComponent = ( isDarkMode ) => {
  const themeStyle = {
    backgroundColor: isDarkMode ? '#2c3e50' : '#ecf0f1',
    color: isDarkMode ? '#ecf0f1' : '#2c3e50',
    padding: '1.5rem',
    borderRadius: '10px',
    border: `1px solid ${isDarkMode ? '#34495e' : '#bdc3c7'}`,
    transition: 'all 0.3s ease'
  };

  return (
    <div style={themeStyle}>
      <h3>🎨 Тема: {isDarkMode ? 'Тёмная' : 'Светлая'}</h3>
      <p>Этот компонент меняет фон и цвет текста на основе пропа <code>isDarkMode</code>.</p>
    </div>
  );
};