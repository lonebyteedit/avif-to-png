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

export const grid = style({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
    marginTop: '25px',
    '@media': {
        '(max-width: 768px)': {
            gridTemplateColumns: '1fr',
        }
    }
});

export const card = style({
    background: 'var(--bg-secondary)',
    padding: '25px',
    borderRadius: 'var(--border-radius)',
    boxShadow: 'var(--card-shadow)',
});

export const cardIcon = style({
    fontSize: '2rem',
    color: 'var(--primary)',
    marginBottom: '15px',
});

export const cardTitle = style({
    fontSize: '1.2rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    marginBottom: '10px',
});

export const cardContent = style({
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    fontSize: '0.95rem',
});