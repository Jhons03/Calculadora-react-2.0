import React from 'react';
import './Display.css';


export default function Display({ previous, current }) {
return (
<div className="display" role="status" aria-live="polite">
<div className="previous">{previous}</div>
<div className="current">{current || '0'}</div>
</div>
);
}