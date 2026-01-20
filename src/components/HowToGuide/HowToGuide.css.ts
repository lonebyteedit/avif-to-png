import { style } from '@vanilla-extract/css';

export const wrapper = style({
    margin: '50px 0 0',
});

export const title = style({
    fontSize: '1.8rem',
    color: 'var(--text-primary)',
    marginBottom: '10px', // Adjust margin for subtitle
    textAlign: 'center',
    '@media': {
        '(max-width: 768px)': {
            fontSize: '1.5rem',
        }
    }
});

export const subtitle = style({
    color: 'var(--text-secondary)',
    maxWidth: '600px',
    margin: '0 auto 25px',
    textAlign: 'center',
    fontSize: '1rem',
});

export const stepsContainer = style({
    display: 'flex',
    gap: '20px',
    marginTop: '25px',
    '@media': {
        '(max-width: 768px)': {
            flexDirection: 'column'
        }
    }
});

export const stepCard = style({
    flex: 1,
    background: 'var(--bg-secondary)',
    padding: '30px 25px',
    borderRadius: 'var(--border-radius)',
    boxShadow: 'var(--card-shadow)',
    textAlign: 'center',
    borderTop: '4px solid var(--primary)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    selectors: {
        '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
        }
    }
});

export const stepIcon = style({
    fontSize: '2.5rem',
    color: 'var(--primary)',
    marginBottom: '15px',
    display: 'inline-block',
});

export const stepHeader = style({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '15px',
});

export const stepNumber = style({
    background: 'var(--primary)',
    color: 'white',
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1rem',
});

export const stepTitle = style({
    fontSize: '1.2rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
});

export const stepDescription = style({
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    fontSize: '0.95rem',
});
