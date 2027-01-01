import React from 'react';

const Words = ({ text, className }) =>
    text.split(/\s+/).map((word, i) => (
        <React.Fragment key={i}>
            {i > 0 && ' '}
            <span className={`${className}-wrapper`}>
                <span className={className}>{word}</span>
            </span>
        </React.Fragment>
    ));

export default Words;
