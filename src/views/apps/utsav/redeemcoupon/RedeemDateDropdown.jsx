'use client'

import { useState } from "react";

const RedeemDateDropdown = ({ dates }) => {
    const [expanded, setExpanded] = useState(false);

    const toggle = () => setExpanded(!expanded);


    // formate date
    const expiryDateFun = (expiryDates) => {
        if (Array.isArray(expiryDates)) {
            return expiryDates.map(date =>
                new Date(date).toLocaleDateString('en-GB')
            ).join(', '); // Join the formatted dates with commas or line breaks
        } else {
            return new Date(expiryDates).toLocaleDateString('en-GB');
        }
    };

    return (
        <div>
            <div className="font-medium">
                {expiryDateFun(dates.slice(0, 2))}
                {!expanded && '...'}
            </div>
            {expanded && (
                <div className="text-sm mt-1">
                    {dates.slice(2).map((date, idx) => (
                        <div key={idx}>{new Date(date).toLocaleDateString('en-GB')}</div>
                    ))}
                </div>
            )}
            <button
                onClick={toggle}
                className="text-white text-xs underline mt-1 rounded"
            >
                {expanded ? 'Show less' : 'Show more'}
            </button>
        </div>
    );
};


export default RedeemDateDropdown;
