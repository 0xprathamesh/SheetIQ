"use client"
import React, { useState, useRef, useEffect } from 'react';

interface UnderlinedTooltipProps {
  text: string;
  meaning: string | React.ReactNode;
  className?: string;
  tooltipClassName?: string;
  underlineStyle?: 'dotted' | 'dashed' | 'solid' | 'wavy';
  position?: 'top' | 'bottom' | 'left' | 'right';
}

const UnderlinedTooltip: React.FC<UnderlinedTooltipProps> = ({
  text,
  meaning,
  className = '',
  tooltipClassName = '',
  underlineStyle = 'solid',
  position = 'top',
}) => {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  // Handle click outside to close tooltip
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        tooltipRef.current && 
        textRef.current && 
        !tooltipRef.current.contains(event.target as Node) && 
        !textRef.current.contains(event.target as Node)
      ) {
        setIsTooltipVisible(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Calculate position styles
  const getPositionStyles = () => {
    const positionStyles: React.CSSProperties = {};
    
    switch (position) {
      case 'top':
        positionStyles.bottom = '100%';
        positionStyles.left = '50%';
        positionStyles.transform = 'translateX(-50%)';
        positionStyles.marginBottom = '8px';
        break;
      case 'bottom':
        positionStyles.top = '100%';
        positionStyles.left = '50%';
        positionStyles.transform = 'translateX(-50%)';
        positionStyles.marginTop = '8px';
        break;
      case 'left':
        positionStyles.right = '100%';
        positionStyles.top = '50%';
        positionStyles.transform = 'translateY(-50%)';
        positionStyles.marginRight = '8px';
        break;
      case 'right':
        positionStyles.left = '100%';
        positionStyles.top = '50%';
        positionStyles.transform = 'translateY(-50%)';
        positionStyles.marginLeft = '8px';
        break;
      default:
        positionStyles.bottom = '100%';
        positionStyles.left = '50%';
        positionStyles.transform = 'translateX(-50%)';
        positionStyles.marginBottom = '8px';
    }
    
    return positionStyles;
  };

  return (
    <div className="inline-block relative">
      <span
        ref={textRef}
        className={`font-bold cursor-pointer ${className}`}
        style={{ 
          textDecoration: 'underline',
          textDecorationStyle: underlineStyle,
          textDecorationThickness: '1px',
        }}
        onClick={() => setIsTooltipVisible(!isTooltipVisible)}
      >
        {text}
      </span>
      
      {isTooltipVisible && (
        <div
          ref={tooltipRef}
          className={`absolute z-50 bg-white rounded shadow-lg p-4 max-w-xs border border-gray-200 ${tooltipClassName}`}
          style={{
            ...getPositionStyles(),
          }}
        >
          <div className="text-sm text-gray-700">{meaning}</div>
        </div>
      )}
    </div>
  );
};

export default UnderlinedTooltip;