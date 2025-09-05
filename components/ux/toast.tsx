import React, { useState, useEffect } from 'react';

interface ToastProps {
  type?: 'success' | 'error' | 'warning' | 'info';
  message: string;
  time?: number;
  onClose?: () => void;
}

const Toast: React.FC<ToastProps> = ({ 
  type = 'info', 
  message, 
  time = 3000, 
  onClose 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    console.log('Toast mounted:', { type, message, time }); // Debug log
    
    // Show toast with entrance animation
    const showTimer = setTimeout(() => {
      setIsVisible(true);
      console.log('Toast visible set to true'); // Debug log
    }, 10);

    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const increment = 100 / (time / 50);
        return Math.min(prev + increment, 100);
      });
    }, 50);

    // Auto-hide toast after specified time
    const hideTimer = setTimeout(() => {
      console.log('Toast auto-hiding'); // Debug log
      handleClose();
    }, time);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      clearInterval(progressInterval);
    };
  }, [time]);

  const handleClose = () => {
    console.log('Toast closing'); // Debug log
    setIsLeaving(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, 300);
  };

  const getToastStyles = (): React.CSSProperties => {
    const typeColors = {
      success: { bg: '#f0fdf4', border: '#10b981', text: '#065f46' },
      error: { bg: '#fef2f2', border: '#ef4444', text: '#991b1b' },
      warning: { bg: '#fffbeb', border: '#f59e0b', text: '#92400e' },
      info: { bg: '#eff6ff', border: '#3b82f6', text: '#1e40af' }
    };

    const colors = typeColors[type];

    return {
      position: 'fixed',
      top: '1rem',
      right: '1rem',
      zIndex: 9999,
      minWidth: '320px',
      maxWidth: '384px',
      borderRadius: '0.5rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      borderLeft: `4px solid ${colors.border}`,
      backgroundColor: colors.bg,
      color: colors.text,
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      transform: isLeaving 
        ? 'translateX(100%) scale(0.95)' 
        : isVisible 
          ? 'translateX(0) scale(1)' 
          : 'translateX(100%) scale(0.95)',
      opacity: isLeaving ? 0 : isVisible ? 1 : 0,
    };
  };

  const getProgressBarColor = (): string => {
    const colors = {
      success: "#10b981",
      error: "#ef4444",
      warning: "#f59e0b",
      info: "#3b82f6"
    };
    return colors[type];
  };

  const getIcon = (): JSX.Element => {
    const iconStyle: React.CSSProperties = {
      width: '20px',
      height: '20px',
      marginRight: '12px',
      flexShrink: 0
    };
    
    switch (type) {
      case 'success':
        return (
          <svg style={{...iconStyle, color: '#10b981'}} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'error':
        return (
          <svg style={{...iconStyle, color: '#ef4444'}} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
      case 'warning':
        return (
          <svg style={{...iconStyle, color: '#f59e0b'}} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'info':
      default:
        return (
          <svg style={{...iconStyle, color: '#3b82f6'}} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  // Add debug logging
  console.log('Toast render state:', { isVisible, isLeaving, progress });

  // Don't render if not visible and not leaving
  if (!isVisible && !isLeaving) {
    console.log('Toast not rendering - not visible and not leaving');
    return null;
  }

  return (
    <div style={getToastStyles()}>
      {/* Progress Bar */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        height: '4px',
        backgroundColor: 'rgba(0,0,0,0.1)',
        width: '100%'
      }}>
        <div 
          style={{
            height: '100%',
            backgroundColor: getProgressBarColor(),
            width: `${progress}%`,
            transition: 'width 0.075s ease-linear'
          }}
        />
      </div>
      
      {/* Toast Content */}
      <div style={{ padding: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          {getIcon()}
          <div style={{ flex: 1 }}>
            <p style={{ 
              fontSize: '14px', 
              fontWeight: 500, 
              margin: 0,
              lineHeight: '1.4'
            }}>
              {message}
            </p>
          </div>
          <button
            onClick={handleClose}
            style={{
              marginLeft: '16px',
              color: '#9ca3af',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <svg style={{ width: '16px', height: '16px' }} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toast;