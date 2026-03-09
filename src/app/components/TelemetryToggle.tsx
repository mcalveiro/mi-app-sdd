'use client';

import { useState } from 'react';
import TelemetryIndicator, { TelemetryStatus } from './TelemetryIndicator';

export default function TelemetryToggle() {
    const [status, setStatus] = useState<TelemetryStatus>('ready');

    const toggleStatus = () => {
        setStatus((prev) => (prev === 'ready' ? 'offline' : 'ready'));
    };

    const isReady = status === 'ready';
    const buttonLabel = isReady ? 'Go Offline' : 'Go Ready';

    return (
        <div className="flex items-center gap-3">
            <TelemetryIndicator status={status} />
            <button
                onClick={toggleStatus}
                aria-label={`Toggle system status. Currently: ${status}`}
                aria-pressed={isReady}
                className="rounded-md px-2 py-1 text-xs font-medium text-gray-600 border border-gray-300 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-neon-green focus:ring-offset-2 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-800 transition-colors"
            >
                {buttonLabel}
            </button>
        </div>
    );
}