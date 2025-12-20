'use client';

import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

interface MathRendererProps {
    text: string;
    className?: string;
}

export function MathRenderer({ text, className }: MathRendererProps) {
    if (!text) return null;

    // Split text by LaTeX delimiters: $$...$$ for block math, $...$ for inline math
    // We also look for common LaTeX commands that might not be wrapped
    const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$)/g);

    return (
        <span className={className}>
            {parts.map((part, index) => {
                if (part.startsWith('$$') && part.endsWith('$$')) {
                    const math = part.slice(2, -2);
                    return <BlockMath key={index} math={math} />;
                } else if (part.startsWith('$') && part.endsWith('$')) {
                    const math = part.slice(1, -1);
                    return <InlineMath key={index} math={math} />;
                }

                // If the part contains common LaTeX commands but no delimiters, 
                // try to render it as inline math if it looks like a formula
                if (part.includes('\\') && (part.includes('{') || part.includes('_') || part.includes('^'))) {
                    return <InlineMath key={index} math={part} />;
                }

                return <span key={index}>{part}</span>;
            })}
        </span>
    );
}
