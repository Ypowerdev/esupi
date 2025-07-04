/*  Лоадер с точками  */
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

/*  Лодер змейки  */
// import React from "react";
// import styled, { keyframes } from "styled-components";

// interface StyledDiv {
//     size?: number
// }

// const infinityAnimation = keyframes`
//   0% {
//     stroke-dashoffset: 0;
//   }
//   100% {
//     stroke-dashoffset: -200;
//   }
// `;

// const InfinityLoaderContainer = styled.div<StyledDiv>`
//   display: inline-block;
//   width: ${props => props.size}px;
//   height: ${props => props.size}px;
// `;

// const StyledSVG = styled.svg`
//   width: 100%;
//   height: 100%;
// `;

// const InfinityPath = styled.path`
//   fill: none;
//   stroke: ${props => props.color};
//   stroke-width: ${props => props.strokeWidth};
//   stroke-linecap: round;
//   stroke-dasharray: 100;
//   animation: ${infinityAnimation} ${props => props.speed}s linear infinite;
// `;

// interface InfinityLoaderProps {
//   size?: number;
//   color?: string;
//   strokeWidth?: number;
//   speed?: number;
//   isLoading: boolean;
// }

// const Loader: React.FC<InfinityLoaderProps> = ({
//   size = 180,
//   color = "rgb(239, 68, 68)",
//   strokeWidth = 4,
//   speed = 2,
//   isLoading
// }) => {
//   return (
//     isLoading && (
//     <div className="h-full w-full flex items-center justify-center bg-white/75 fixed top-0 bottom-0 left-0 right-0 z-[50]">
//         <InfinityLoaderContainer size={size}>
//             <StyledSVG viewBox="0 0 100 50">
//                 <InfinityPath
//                 d="M20,25 C20,10 35,10 35,25 C35,40 50,40 50,25 C50,10 65,10 65,25 C65,40 80,40 80,25"
//                 color={color}
//                 strokeWidth={strokeWidth}
//                 speed={speed}
//                 />
//             </StyledSVG>
//         </InfinityLoaderContainer>
//     </div>
//     )
//   );
// };

// export default Loader;

import React from "react";
import styled, { keyframes } from "styled-components";

// Анимация рисования линии
const drawLine = keyframes`
  0% { stroke-dashoffset: 1000; }
  100% { stroke-dashoffset: 0; }
`;

// Анимация движения точки вдоль пути
const moveDot = keyframes`
  0% { offset-distance: 0%; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
`;

const pulseDots = keyframes`
  0% { opacity: 0; }
  50% { opacity: 1; }
  100% { opacity: 0; }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.85);
  gap: 10px;
  position: fixed;
  left: 0;
  bottom: 0;
  right: 0;
  top: 0;
  z-index: 50;
  height: 100%;
  width: 100%;
`;

const LoaderText = styled.p`
  margin: 0 0 -20px 0;
  font-family: "Courier New", monospace;
  font-size: 1.2rem;
  color: rgba(18, 81, 25, 1);
  display: flex;
  gap: 5px;
  line-height: 1;
  align-items: flex-end;
`;

const SvgContainer = styled.svg`
  width: 250px;
  height: 150px;
`;

const GraphPaper = styled.rect`
  fill: #f9f9f9;
  stroke: #eee;
  stroke-width: 1;
`;

const GraphLine = styled.path`
  stroke: rgba(18, 81, 25, 1);
  stroke-width: 2;
  fill: none;
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: ${drawLine} 2.5s ease-in-out infinite;
`;

const SensorDot = styled.circle`
  fill: rgba(18, 81, 25, 1);
  offset-path: path(
    "M20,75 C40,45 60,105 80,65 C100,25 120,85 140,55 C160,25 180,95 190,75"
  );
  offset-rotate: 0deg;
  animation: ${moveDot} 2.5s linear infinite;
  filter: drop-shadow(0 0 2px rgba(3, 105, 161, 0.7));
`;

const Dot = styled.span`
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-bottom: 5px;
  background: rgba(18, 81, 25, 1);
  border-radius: 50%;
  animation: ${pulseDots} 1s infinite;

  &:nth-child(2) {
    animation-delay: 0.1s;
  }

  &:nth-child(3) {
    animation-delay: 0.2s;
  }
`;

const Loader = ({ isLoading }: { isLoading: boolean }) => {
  return (
    isLoading && (
      <Container>
        <LoaderText>
          Загрузка
          <Dot />
          <Dot />
          <Dot />
        </LoaderText>
        <SvgContainer viewBox="0 0 200 120">
          {/* Фон (миллиметровка) */}
          <GraphPaper x="10" y="20" width="180" height="80" rx="3" />

          {/* Горизонтальные линии сетки */}
          {[30, 50, 70, 90].map((y) => (
            <line
              key={y}
              x1="10"
              y1={y}
              x2="190"
              y2={y}
              stroke="#eee"
              strokeWidth="0.5"
            />
          ))}

          {/* Главная линия графика */}
          <GraphLine
            d="M20,75 
             C40,45 60,105 80,65 
             C100,25 120,85 140,55 
             C160,25 180,95 190,75"
          />

          {/* Двигающаяся точка-датчик */}
          <SensorDot r="4" />
        </SvgContainer>
      </Container>
    )
  );
};

export default Loader;
