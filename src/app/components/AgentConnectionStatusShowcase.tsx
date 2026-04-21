/*
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 */
"use client";

import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { AgentConnectionStatusType } from "./ModernSidebar";

export default function AgentConnectionStatusShowcase() {
  const [connectionStatus, setConnectionStatus] = useState<AgentConnectionStatusType>('SUCCESS');
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);

  const handleManualReconnect = () => {
    console.log('Manual reconnect triggered');
    setIsReconnecting(true);
    setReconnectAttempts(prev => prev + 1);
    
    // Simulate reconnection attempt
    setTimeout(() => {
      setIsReconnecting(false);
      if (reconnectAttempts < 4) {
        setConnectionStatus('SUCCESS');
        setReconnectAttempts(0);
      }
    }, 2000);
  };

  const simulateConnectionLoss = () => {
    setConnectionStatus('ERROR');
    setReconnectAttempts(0);
  };

  const simulateConnecting = () => {
    setConnectionStatus('PENDING');
    setTimeout(() => {
      setConnectionStatus('SUCCESS');
    }, 3000);
  };

  const simulateReconnecting = () => {
    setConnectionStatus('ERROR');
    setIsReconnecting(true);
    setReconnectAttempts(2);
    
    setTimeout(() => {
      setIsReconnecting(false);
      setConnectionStatus('SUCCESS');
      setReconnectAttempts(0);
    }, 3000);
  };

  const simulateMaxReconnectFailed = () => {
    setConnectionStatus('ERROR');
    setReconnectAttempts(5);
    setIsReconnecting(false);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl text-foreground">Agent Connection Status Showcase</h1>
          <p className="text-muted-foreground">
            Test different connection states integrated into ModernSidebar
          </p>
        </div>

        {/* Current Status */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl text-card-foreground">Current Status</h2>
          <div className="flex flex-wrap gap-3 items-center">
            <Badge variant={connectionStatus === 'SUCCESS' ? 'default' : connectionStatus === 'PENDING' ? 'secondary' : 'destructive'}>
              Status: {connectionStatus}
            </Badge>
            {isReconnecting && (
              <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                Reconnecting... ({reconnectAttempts}/5)
              </Badge>
            )}
            {connectionStatus === 'ERROR' && reconnectAttempts >= 5 && (
              <Badge variant="destructive">
                Connection Failed (Max attempts reached)
              </Badge>
            )}
          </div>
        </Card>

        {/* Test Scenarios */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl text-card-foreground">Test Scenarios</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              onClick={() => {
                setConnectionStatus('SUCCESS');
                setIsReconnecting(false);
                setReconnectAttempts(0);
              }}
              variant={connectionStatus === 'SUCCESS' && !isReconnecting ? 'default' : 'outline'}
            >
              ✅ Connected (Normal)
            </Button>
            
            <Button
              onClick={simulateConnecting}
              variant={connectionStatus === 'PENDING' ? 'default' : 'outline'}
            >
              🔄 Connecting...
            </Button>
            
            <Button
              onClick={simulateConnectionLoss}
              variant={connectionStatus === 'ERROR' && !isReconnecting ? 'default' : 'outline'}
            >
              ❌ Disconnected
            </Button>
            
            <Button
              onClick={simulateReconnecting}
              variant={isReconnecting ? 'default' : 'outline'}
            >
              🔁 Reconnecting (Auto)
            </Button>
            
            <Button
              onClick={simulateMaxReconnectFailed}
              variant={reconnectAttempts >= 5 ? 'default' : 'outline'}
            >
              ⛔ Connection Failed
            </Button>
            
            <Button
              onClick={handleManualReconnect}
              variant="outline"
              disabled={connectionStatus !== 'ERROR'}
            >
              🔧 Manual Reconnect
            </Button>
          </div>
        </Card>

        {/* Visual Indicators Guide */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl text-card-foreground">Visual Indicators Guide</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-medium text-foreground">Collapsed Sidebar State:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Status ring around avatar (green, yellow, orange, or red)</li>
                <li>Pulsing animation for connecting/reconnecting states</li>
                <li>Hover tooltip shows connection status and reconnect button</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-medium text-foreground">Uncollapsed Sidebar State:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Status ring around avatar</li>
                <li>Small status dot next to role text</li>
                <li>Both elements pulse when connecting/reconnecting</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-medium text-foreground">Dropdown Menu:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Connection Status section at the top</li>
                <li>Shows current status with colored dot</li>
                <li>Displays reconnect attempt count when reconnecting</li>
                <li>Reconnect button appears when disconnected</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Status Color Reference */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl text-card-foreground">Status Colors</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-accent ring-2 ring-accent" />
              <span className="text-sm">Connected (Green)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-yellow-400 ring-2 ring-yellow-400 animate-pulse" />
              <span className="text-sm">Connecting (Yellow, Pulsing)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-orange-400 ring-2 ring-orange-400 animate-pulse" />
              <span className="text-sm">Reconnecting (Orange, Pulsing)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-destructive ring-2 ring-destructive" />
              <span className="text-sm">Disconnected/Failed (Red)</span>
            </div>
          </div>
        </Card>

        {/* Instructions */}
        <Card className="p-6 space-y-4 bg-brand-secondary/30 border-brand-primary/20">
          <h2 className="text-xl text-card-foreground">How to Test</h2>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>1. Look at the sidebar on the left side of the screen</p>
            <p>2. The user profile section at the bottom shows the connection status</p>
            <p>3. Click different scenario buttons above to change the connection state</p>
            <p>4. In collapsed mode: Hover over the avatar to see connection details</p>
            <p>5. In uncollapsed mode: Notice the status ring and dot next to role</p>
            <p>6. Click the user profile to open the dropdown and see connection status section</p>
            <p>7. When disconnected, use the Reconnect button in the dropdown or tooltip</p>
          </div>
        </Card>

        {/* Mock Props Display */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl text-card-foreground">Current Props Being Passed</h2>
          <div className="bg-muted/30 rounded-lg p-4 font-mono text-sm space-y-1">
            <div>connectionStatus: <span className="text-brand-primary">'{connectionStatus}'</span></div>
            <div>agentEmail: <span className="text-brand-primary">'dasun.t@hsenidmobile.com'</span></div>
            <div>isReconnecting: <span className="text-brand-primary">{isReconnecting.toString()}</span></div>
            <div>reconnectAttempts: <span className="text-brand-primary">{reconnectAttempts}</span></div>
            <div>maxReconnectAttempts: <span className="text-brand-primary">5</span></div>
            <div>onManualReconnect: <span className="text-brand-primary">function</span></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
