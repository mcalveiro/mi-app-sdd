export type TelemetryStatus = 'ready' | 'offline';

export interface TelemetryIndicatorProps {
  status: TelemetryStatus;
}

const TELEMETRY_CONFIG = {
  ready: {
    label: 'System Ready',
    circleClass: 'bg-neon-green animate-neon-pulse',
    textClass: 'text-neon-green',
  },
  offline: {
    label: 'Offline',
    circleClass: 'bg-gray-500',
    textClass: 'text-gray-500',
  },
} as const;

export default function TelemetryIndicator({ status }: TelemetryIndicatorProps) {
  const config = TELEMETRY_CONFIG[status];

  return (
    <div className="flex items-center gap-2">
      <span
        className={`inline-block h-3 w-3 rounded-full ${config.circleClass}`}
        aria-hidden="true"
      />
      <span className={`text-sm font-mono font-medium tracking-wide ${config.textClass}`}>
        {config.label}
      </span>
    </div>
  );
}
