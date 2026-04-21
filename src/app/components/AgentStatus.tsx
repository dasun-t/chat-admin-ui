import React from "react";
import { Circle, Wifi, WifiOff } from "lucide-react";
import { cn } from "./ui/utils";

interface AgentStatusProps {
  isConnected: boolean;
  agentName: string;
  agentEmail?: string;
}

export default function AgentStatus({
  isConnected,
  agentName,
  agentEmail,
}: AgentStatusProps) {
  return (
    <div className="bg-background border-b border-border p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center">
            <span className="text-white font-medium">
              {agentName.charAt(0).toUpperCase()}
            </span>
          </div>

          <div>
            <h4 className="font-medium text-brand-neutral-dark">
              {agentName}
            </h4>
            {agentEmail && (
              <p className="text-sm text-brand-neutral">
                {agentEmail}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium",
              isConnected
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700",
            )}
          >
            {isConnected ? (
              <>
                <Circle
                  size={8}
                  className="fill-current animate-pulse"
                />
                <Wifi size={14} />
                <span>Connected</span>
              </>
            ) : (
              <>
                <Circle size={8} className="fill-current" />
                <WifiOff size={14} />
                <span>Disconnected</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}