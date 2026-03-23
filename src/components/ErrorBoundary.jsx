import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(_error) {
        return { hasError: true };
    }

    componentDidCatch(error) {
        console.warn("Spline WebGL Context Crashed or 403'd:", error);
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback || (
                <div style={{
                    width: '300px',
                    height: '400px',
                    background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(99, 102, 241, 0.2))',
                    borderRadius: '2rem',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 0 50px rgba(168, 85, 247, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-purple)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em'
                }}>
                    Interactive Core Offline
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
