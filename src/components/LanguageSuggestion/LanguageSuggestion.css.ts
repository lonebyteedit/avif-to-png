import { style, keyframes, globalStyle } from '@vanilla-extract/css';

const slideIn = keyframes({
    '0%': { transform: 'translate(-50%, 30px)', opacity: 0 },
    '100%': { transform: 'translate(-50%, 0)', opacity: 1 },
});

export const container = style({
    // Positioning
    position: 'fixed',
    top: '25vh',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 999,
    
    // Sizing
    width: 'calc(100% - 40px)',
    minWidth: '380px',
    maxWidth: '440px',

    // Visuals
    background: 'var(--bg-secondary)',
    borderRadius: '20px',
    padding: '32px',
    
    direction: 'ltr',
    textAlign: 'left',

    boxShadow: `
        0 10px 30px rgba(0, 0, 0, 0.3),
        0 20px 60px rgba(0, 0, 0, 0.15),
        inset 0 0 0 1px rgba(255, 255, 255, 0.05)
    `,
    border: '1px solid var(--border-color)',
    
    // Layout
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',

    animation: `${slideIn} 0.5s cubic-bezier(0.16, 1, 0.3, 1)`,
    backdropFilter: 'blur(16px)',

    // Mobile Adaptation
    '@media': {
        '(max-width: 768px)': {
            width: 'calc(100% - 32px)',
            minWidth: 'unset',
            padding: '24px',
            gap: '20px',
            transform: 'translateX(-50%)',
        }
    }
});

export const header = style({
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    
    '@media': {
        '(max-width: 768px)': {
            gap: '16px',
        }
    }
});

export const icon = style({
    fontSize: '1.5rem',
    color: 'var(--primary)',
    
    // Icon Container
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '52px',
    height: '52px',
    background: 'var(--bg-tertiary)',
    borderRadius: '14px',
    flexShrink: 0,

    '@media': {
        '(max-width: 768px)': {
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            fontSize: '1.25rem',
        }
    }
});

export const text_content = style({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    flex: 1,
});

export const title = style({
    fontSize: '1.3rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    lineHeight: 1.3,

    '@media': {
        '(max-width: 768px)': {
            fontSize: '1.1rem',
        }
    }
});

export const actions = style({
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    
    '@media': {
        '(max-width: 768px)': {
            flexDirection: 'column',
            alignItems: 'stretch',
            width: '100%',
            gap: '8px',
        }
    }
});

globalStyle(`${actions} > *`, {
    '@media': {
        '(max-width: 768px)': {
            justifyContent: 'center',
        }
    }
});

export const close_button = style({
    position: 'absolute',
    top: '12px',
    right: '12px',
    width: '30px',
    height: '30px',
    background: 'transparent',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    padding: 0,
    fontSize: '1.1rem',
    borderRadius: '50%',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    
    selectors: {
        '&:hover': {
            background: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
        }
    }
});
