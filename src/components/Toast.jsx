import React, { useEffect } from 'react';

function Toast({ toast, setToast }) {
  useEffect(() => {
    if (toast.visible) {
      // Reproduz som leve de notificação
      const audio = new Audio('/notify.mp3');
      audio.volume = 0.2;
      audio.play().catch(() => {}); // Evita bloqueio do navegador

      const timer = setTimeout(() => {
        setToast({ ...toast, visible: false });
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, setToast]);

  if (!toast.visible) return null;

  const getStyle = () => {
    switch (toast.type) {
      case 'success':
        return { bg: '#198754', icon: '✅' };
      case 'error':
        return { bg: '#dc3545', icon: '❌' };
      case 'info':
      default:
        return { bg: '#0d6efd', icon: 'ℹ️' };
    }
  };

  const { bg, icon } = getStyle();

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        background: bg,
        color: 'white',
        padding: '16px 20px',
        borderRadius: '12px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '16px',
        fontWeight: 500,
        zIndex: 10000,
        animation: 'floatIn 0.4s ease, glow 1.8s infinite alternate',
        transformStyle: 'preserve-3d',
      }}
    >
      <span
        style={{
          fontSize: '22px',
          transform: 'translateZ(12px)',
        }}
      >
        {icon}
      </span>
      <span>{toast.message}</span>
    </div>
  );
}

export default Toast;
