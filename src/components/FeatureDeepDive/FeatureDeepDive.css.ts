import { style } from '@vanilla-extract/css';

export const wrapper = style({
    margin: '50px 0 0',
});

export const header = style({
    textAlign: 'center',
    marginBottom: '25px',
});

export const title = style({
    fontSize: '1.8rem',
    color: 'var(--text-primary)',
    marginBottom: '10px',
    '@media': {
        '(max-width: 768px)': {
            fontSize: '1.5rem',
        }
    }
});

export const subtitle = style({
    color: 'var(--text-secondary)',
    maxWidth: '600px',
    margin: '0 auto',
    fontSize: '1rem',
});

export const featureList = style({
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    maxWidth: '1000px',
    margin: '30px auto 0',
    background: 'var(--bg-secondary)',
    borderRadius: 'var(--border-radius)',
    padding: '25px 25px',
    boxShadow: 'var(--card-shadow)',
    '@media': {
        '(max-width: 768px)': {
            padding: '25px 15px',
        }
    }
});

export const featureItem = style({
    padding: '15px 0',
    borderBottom: '1px solid var(--border-color)',
    selectors: {
        '&:last-child': {
            borderBottom: 'none',
            paddingBottom: 0,
        },
        '&:first-child': {
            paddingTop: 0,
        }
    }
});

export const featureHeader = style({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '15px',
});

export const badge = style({
    width: '28px',
    height: '28px',
    borderRadius: '6px',
    background: 'var(--primary)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.9rem',
    fontWeight: 600,
    flexShrink: 0,
});

export const featureTitle = style({
    fontSize: '1.3rem',
    color: 'var(--text-primary)',
    fontWeight: 600,
});

export const featureDescription = style({
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    fontSize: '0.95rem',
    margin: 0
});