// import React from 'react';

// interface LoaderProps {
//   isLoading: boolean;
// }

// const Loader: React.FC<LoaderProps> = ({ isLoading }) => {
//   // Стили для контейнера
//   const containerStyle = {
//     display: isLoading ? 'flex' : 'none',
//     justifyContent: 'center',
//     alignItems: 'center',
//     animation: 'fade 0.3s ease-in-out',
//     position: 'fixed' as const,
//     top: '0',
//     left: '0',
//     bottom: '0',
//     right: '0',
//     zIndex: '100',
//     backgroundColor: 'rgba(255, 255, 255, .5)'
//   };

//   // Базовые стили для точек
//   const dotBaseStyle = {
//     width: '16px',
//     height: '16px',
//     margin: '0 6px',
//     borderRadius: '50%',
//     background: 'linear-gradient(145deg, #ff3a3a, #d63030)',
//     boxShadow: '0 0 10px rgba(255, 58, 58, 0.5)',
//     animation: 'pulse 1.5s ease-in-out infinite'
//   };

//   // Стили для отдельных точек с разной задержкой анимации
//   const dot1Style = { ...dotBaseStyle };
//   const dot2Style = { ...dotBaseStyle, animationDelay: '0.2s' };
//   const dot3Style = { ...dotBaseStyle, animationDelay: '0.4s' };

//   return (
//     <div style={containerStyle}>
//       <div style={dot1Style} />
//       <div style={dot2Style} />
//       <div style={dot3Style} />
//     </div>
//   );
// };

// export default Loader;


import React from "react";
import styled, { keyframes } from "styled-components";

const infinityAnimation = keyframes`
  0% {
    stroke-dashoffset: 0;
  }
  100% {
    stroke-dashoffset: -200;
  }
`;

const InfinityLoaderContainer = styled.div`
  display: inline-block;
  width: ${props => props.size}px;
  height: ${props => props.size}px;
`;

const StyledSVG = styled.svg`
  width: 100%;
  height: 100%;
`;

const InfinityPath = styled.path`
  fill: none;
  stroke: ${props => props.color};
  stroke-width: ${props => props.strokeWidth};
  stroke-linecap: round;
  stroke-dasharray: 100;
  animation: ${infinityAnimation} ${props => props.speed}s linear infinite;
`;

interface InfinityLoaderProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  speed?: number;
  isLoading: boolean;
}

const Loader: React.FC<InfinityLoaderProps> = ({
  size = 180,
  color = "rgb(239, 68, 68)",
  strokeWidth = 4,
  speed = 2,
  isLoading
}) => {
  return (
    isLoading && (
    <div className="h-full w-full flex items-center justify-center bg-white/50 fixed top-0 bottom-0 left-0 right-0">
        <InfinityLoaderContainer size={size}>
        <StyledSVG viewBox="0 0 100 50">
            <InfinityPath
            d="M20,25 C20,10 35,10 35,25 C35,40 50,40 50,25 C50,10 65,10 65,25 C65,40 80,40 80,25"
            color={color}
            strokeWidth={strokeWidth}
            speed={speed}
            />
        </StyledSVG>
        </InfinityLoaderContainer>
    </div>
    )
  );
};

export default Loader;