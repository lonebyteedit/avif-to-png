import { style, keyframes } from '@vanilla-extract/css';

const fadeIn = keyframes({
    '0%': { opacity: 0, transform: 'translateY(5px)' },
    '100%': { opacity: 1, transform: 'translateY(0)' },
});

export const tooltip_wrapper = style({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
});

export const tooltip_content = style({
    position: 'absolute',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    padding: '10px 15px',
    borderRadius: '8px',
    boxShadow: 'var(--card-shadow)',
    border: '1px solid var(--border-color)',
    fontSize: '14px',
    lineHeight: 1.6,
    maxWidth: '300px',
    textAlign: 'left',
    zIndex: 1000,
    animation: `${fadeIn} 0.2s ease-out`,
    pointerEvents: 'none', // Allow mouse events to pass through to elements below
});

export const tooltip_arrow = style({
    position: 'absolute',
    width: '10px',
    height: '10px',
    background: 'var(--bg-tertiary)',
    borderLeft: '1px solid var(--border-color)',
    borderTop: '1px solid var(--border-color)',
    transform: 'rotate(45deg)',
    zIndex: 999,
});
