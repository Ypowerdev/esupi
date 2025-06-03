import React from 'react';

interface LoaderProps {
  isLoading: boolean;
}

const Loader: React.FC<LoaderProps> = ({ isLoading }) => {
  // Стили для контейнера
  const containerStyle = {
    display: isLoading ? 'flex' : 'none',
    justifyContent: 'center',
    alignItems: 'center',
    animation: 'fade 0.3s ease-in-out',
    position: 'fixed' as const,
    top: '0',
    left: '0',
    bottom: '0',
    right: '0',
    zIndex: '100',
    backgroundColor: 'rgba(255, 255, 255, .5)'
  };

  // Базовые стили для точек
  const dotBaseStyle = {
    width: '16px',
    height: '16px',
    margin: '0 6px',
    borderRadius: '50%',
    background: 'linear-gradient(145deg, #ff3a3a, #d63030)',
    boxShadow: '0 0 10px rgba(255, 58, 58, 0.5)',
    animation: 'pulse 1.5s ease-in-out infinite'
  };

  // Стили для отдельных точек с разной задержкой анимации
  const dot1Style = { ...dotBaseStyle };
  const dot2Style = { ...dotBaseStyle, animationDelay: '0.2s' };
  const dot3Style = { ...dotBaseStyle, animationDelay: '0.4s' };

  return (
    <div style={containerStyle}>
      <div style={dot1Style} />
      <div style={dot2Style} />
      <div style={dot3Style} />
    </div>
  );
};

export default Loader;