import React from 'react';


export default function KeyButton({ className = '', children, onClick, ariaLabel }) {
return (
<button
className={`key-button ${className}`}
onClick={onClick}
aria-label={ariaLabel || String(children)}
type="button"
>
{children}
</button>
);
}