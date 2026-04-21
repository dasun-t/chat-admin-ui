/*
 *
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 * These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 * /
 *
 */

'use client'
import React, { useState, useEffect } from "react";
import { enqueueSnackbar } from "notistack";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { 
  ArrowLeft, 
  CheckCircle2,
  Copy,
  Check,
  Package,
  Bell,
  TrendingDown,
  Eye,
  Settings,
  MapPin,
  Clock
} from "lucide-react";

type HeaderFieldKey = 'key' | 'value';
type ResponseFieldKey = 'sourceKey' | 'targetKey' | 'description';

interface FieldError {
  key?: string;
  value?: string;
  sourceKey?: string;
  targetKey?: string;
}

type OrderTrackingState = 'not-connected' | 'connected' | 'no-permission';

export default function OrderTracking() {
  // DEV MODE: Toggle between states for UI testing
  const [devState, setDevState] = useState<OrderTrackingState>('not-connected');
  
  // Mock permission - set to true for development
  const hasPermission = true;
  
  const [httpMethod, setHttpMethod] = useState("GET");
  const [headers, setHeaders] = useState([{ key: "", value: "" }]);
  const [responseFields, setResponseFields] = useState([
    { sourceKey: "", targetKey: "", description: "" }
  ]);
  const [headerErrors, setHeaderErrors] = useState<FieldError[]>([]);
  const [responseFieldErrors, setResponseFieldErrors] = useState<FieldError[]>([]);
  const [orderIdParam, setOrderIdParam] = useState("");
  const [url, setUrl] = useState("");
  const [orderIdParamError, setOrderIdParamError] = useState("");
  const [urlError, setUrlError] = useState("");
  const [lastUpdate, setLastUpdate] = useState("");

  // Copy states
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedOrderId, setCopiedOrderId] = useState(false);

  // Initialize mock data for connected state
  useEffect(() => {
    if (devState === 'connected' && !url) {
      // Set mock data for connected state
      setUrl("https://api.yourstore.com/tracking");
      setOrderIdParam("order_id");
      setHttpMethod("GET");
      setHeaders([
        { key: "Authorization", value: "Bearer YOUR_API_KEY" },
        { key: "Content-Type", value: "application/json" }
      ]);
      setResponseFields([
        { sourceKey: "order_status", targetKey: "status", description: "Current order status" },
        { sourceKey: "tracking_number", targetKey: "trackingNumber", description: "Shipping tracking number" },
        { sourceKey: "estimated_delivery", targetKey: "estimatedDelivery", description: "Estimated delivery date" }
      ]);
      setLastUpdate(new Date().toISOString());
    }
  }, [devState]);

  const handleBack = () => {
    window.history.back();
  };

  // No loading needed - we're using mock data
  const handleHeaderChange = (index: number, field: HeaderFieldKey, value: string) => {
    const updated = headers.map((header, i) =>
      i === index ? { ...header, [field]: value } : header
    );
    setHeaders(updated);
    const newErrors = [...headerErrors];
    if (newErrors[index]) {
      newErrors[index] = { ...newErrors[index], [field]: undefined };
      setHeaderErrors(newErrors);
    }
  };

  const addHeader = () => {
    setHeaders([...headers, { key: "", value: "" }]);
    setHeaderErrors([...headerErrors, {}]);
  }

  const removeHeader = (index: number) => {
    const updatedHeaders = headers.filter((_, i) => i !== index);
    setHeaders(updatedHeaders);
    const updatedErrors = headerErrors.filter((_, i) => i !== index);
    setHeaderErrors(updatedErrors);
  };

  const handleResponseFieldChange = (index: number, field: ResponseFieldKey, value: string) => {
    const updated = responseFields.map((responseField, i) =>
      i === index ? { ...responseField, [field]: value } : responseField
    );
    setResponseFields(updated);
    const newErrors = [...responseFieldErrors];
    if (newErrors[index]) {
      newErrors[index] = { ...newErrors[index], [field]: undefined };
      setResponseFieldErrors(newErrors);
    }
  };

  const addResponseField = () => {
    setResponseFields([...responseFields, {
      sourceKey: "",
      targetKey: "",
      description: ""
    }]);
    setResponseFieldErrors([...responseFieldErrors, {}]);
  }

  const removeResponseField = (index: number) => {
    const updatedFields = responseFields.filter((_, i) => i !== index);
    setResponseFields(updatedFields);
    const updatedErrors = responseFieldErrors.filter((_, i) => i !== index);
    setResponseFieldErrors(updatedErrors);
  };

  const handleSubmit = async () => {
    let isValid = true;
    const newHeaderErrors: FieldError[] = headers.map(h => ({}));
    const newResponseFieldErrors: FieldError[] = responseFields.map(rf => ({}));

    headers.forEach((header, index) => {
      if (!header.key.trim()) {
        newHeaderErrors[index].key = "Key cannot be empty.";
        isValid = false;
      }
      if (!header.value.trim()) {
        newHeaderErrors[index].value = "Value cannot be empty.";
        isValid = false;
      }
    });
    setHeaderErrors(newHeaderErrors);

    responseFields.forEach((field, index) => {
      if (!field.sourceKey.trim()) {
        newResponseFieldErrors[index].sourceKey = "Source Key cannot be empty.";
        isValid = false;
      }
      if (!field.targetKey.trim()) {
        newResponseFieldErrors[index].targetKey = "Target Key cannot be empty.";
        isValid = false;
      }
    });
    setResponseFieldErrors(newResponseFieldErrors);

    if (!url.trim()) {
      setUrlError("URL cannot be empty");
      isValid = false;
    } else {
      setUrlError("");
    }

    if (!orderIdParam.trim()) {
      setOrderIdParamError("Order ID Parameter Name cannot be empty");
      isValid = false;
    } else {
      setOrderIdParamError("");
    }

    if (!isValid) {
      enqueueSnackbar("Please fill all required fields.", { variant: "error" });
      return;
    }

    // Mock API call - in production, this would call the real API
    console.log("Submitting integration with data:", {
      httpMethod,
      headers,
      responseFields,
      url,
      orderIdParam,
    });

    // Simulate API call
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      enqueueSnackbar("Integration saved successfully!", { variant: "success" });
      setDevState('connected');
      setLastUpdate(new Date().toISOString());
      setHeaderErrors(headers.map(() => ({})));
      setResponseFieldErrors(responseFields.map(() => ({})));
    } catch (err) {
      let message = "Failed to save integration.";
      if (err instanceof Error) {
        message = err.message;
      }
      enqueueSnackbar(message, { variant: "error" });
      console.error("Error saving integration:", err);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header Section - Full Width */}
      <div className="p-6 pt-8 xs:p-5 md:p-10 border-b border-border bg-background">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="text-brand-primary hover:text-brand-primary-dark hover:bg-brand-primary/5 mb-4 -ml-3"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h2 className="text-brand-neutral-dark mb-2">
              Order Tracking Integration
            </h2>
            <p className="text-brand-neutral max-w-3xl">
              Provide real-time order status updates and tracking information to your customers automatically.
            </p>
          </div>

          {/* DEV MODE: State Toggle for UI Testing */}
          {hasPermission && (
            <div className="flex items-center gap-2 p-2 bg-muted rounded-lg border border-border shrink-0">
              <span className="text-xs text-muted-foreground px-2">Dev Mode:</span>
              <select
                value={devState}
                onChange={(e) => setDevState(e.target.value as OrderTrackingState)}
                className="text-xs px-3 py-1.5 border border-border rounded bg-background text-foreground"
              >
                <option value="not-connected">Not Connected</option>
                <option value="connected">Connected</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Content Section - Full Width */}
      <div className="flex-1 p-6 pt-6 xs:p-5 md:p-10 md:pt-6 overflow-auto scrollbar-thin">
        {!hasPermission ? (
          <ContactSalesAdmin integration_name="Order Tracking" />
        ) : devState === 'not-connected' ? (
          <NotConnectedView
            url={url}
            setUrl={setUrl}
            urlError={urlError}
            orderIdParam={orderIdParam}
            setOrderIdParam={setOrderIdParam}
            orderIdParamError={orderIdParamError}
            httpMethod={httpMethod}
            setHttpMethod={setHttpMethod}
            headers={headers}
            handleHeaderChange={handleHeaderChange}
            addHeader={addHeader}
            removeHeader={removeHeader}
            headerErrors={headerErrors}
            responseFields={responseFields}
            handleResponseFieldChange={handleResponseFieldChange}
            addResponseField={addResponseField}
            removeResponseField={removeResponseField}
            responseFieldErrors={responseFieldErrors}
            handleSubmit={handleSubmit}
          />
        ) : (
          <ConnectedView
            url={url}
            orderIdParam={orderIdParam}
            httpMethod={httpMethod}
            headers={headers}
            responseFields={responseFields}
            lastUpdate={lastUpdate}
            copiedUrl={copiedUrl}
            setCopiedUrl={setCopiedUrl}
            copiedOrderId={copiedOrderId}
            setCopiedOrderId={setCopiedOrderId}
          />
        )}
      </div>
    </div>
  );
}

// ==================== NOT CONNECTED VIEW ====================
function NotConnectedView({
  url,
  setUrl,
  urlError,
  orderIdParam,
  setOrderIdParam,
  orderIdParamError,
  httpMethod,
  setHttpMethod,
  headers,
  handleHeaderChange,
  addHeader,
  removeHeader,
  headerErrors,
  responseFields,
  handleResponseFieldChange,
  addResponseField,
  removeResponseField,
  responseFieldErrors,
  handleSubmit
}: any) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Configuration Form */}
        <div className="space-y-6">
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <h4 className="text-brand-neutral-dark">
                  Configure Order Tracking
                </h4>
                <p className="text-sm text-brand-neutral">
                  Set up your API endpoint and configure how order tracking data is retrieved and displayed.
                </p>
              </div>

              {/* API URL */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral-dark">
                  API URL <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="text"
                  placeholder="https://api.example.com/orders"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className={urlError ? 'border-red-500' : ''}
                />
                {urlError && <p className="text-red-500 text-xs">{urlError}</p>}
              </div>

              {/* Order ID Parameter */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral-dark">
                  Order ID Parameter Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="text"
                  placeholder="order_id"
                  value={orderIdParam}
                  onChange={(e) => setOrderIdParam(e.target.value)}
                  className={orderIdParamError ? 'border-red-500' : ''}
                />
                {orderIdParamError && <p className="text-red-500 text-xs">{orderIdParamError}</p>}
                <p className="text-xs text-brand-neutral">
                  The query parameter name used to pass the order ID (e.g., "order_id" for "?order_id=1234")
                </p>
              </div>

              {/* HTTP Method */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral-dark">HTTP Method</Label>
                <select
                  value={httpMethod}
                  onChange={(e) => setHttpMethod(e.target.value)}
                  className="w-full border border-border rounded-md p-2 bg-background text-foreground"
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                </select>
              </div>

              {/* Headers Section */}
              <div className="space-y-3 pt-2">
                <Label className="text-sm text-brand-neutral-dark">Request Headers</Label>
                <div className="space-y-2">
                  {headers.map((header: any, i: number) => (
                    <div key={i} className="flex gap-2">
                      <div className="flex-1">
                        <Input
                          placeholder="Key"
                          value={header.key}
                          onChange={(e) => handleHeaderChange(i, "key", e.target.value)}
                          className={headerErrors[i]?.key ? 'border-red-500' : ''}
                        />
                        {headerErrors[i]?.key && (
                          <p className="text-red-500 text-xs mt-1">{headerErrors[i].key}</p>
                        )}
                      </div>
                      <div className="flex-1">
                        <Input
                          placeholder="Value"
                          value={header.value}
                          onChange={(e) => handleHeaderChange(i, "value", e.target.value)}
                          className={headerErrors[i]?.value ? 'border-red-500' : ''}
                        />
                        {headerErrors[i]?.value && (
                          <p className="text-red-500 text-xs mt-1">{headerErrors[i].value}</p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeHeader(i)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        ×
                      </Button>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addHeader}
                  className="w-full"
                >
                  + Add Header
                </Button>
              </div>

              {/* Response Fields Section */}
              <div className="space-y-3 pt-2">
                <Label className="text-sm text-brand-neutral-dark">Response Field Mapping</Label>
                <div className="space-y-2">
                  {responseFields.map((field: any, i: number) => (
                    <div key={i} className="space-y-2 p-3 border border-border rounded-lg bg-muted/30">
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <Input
                            placeholder="Source Key"
                            value={field.sourceKey}
                            onChange={(e) => handleResponseFieldChange(i, "sourceKey", e.target.value)}
                            className={responseFieldErrors[i]?.sourceKey ? 'border-red-500 bg-background' : 'bg-background'}
                          />
                          {responseFieldErrors[i]?.sourceKey && (
                            <p className="text-red-500 text-xs mt-1">{responseFieldErrors[i].sourceKey}</p>
                          )}
                        </div>
                        <div className="flex-1">
                          <Input
                            placeholder="Target Key"
                            value={field.targetKey}
                            onChange={(e) => handleResponseFieldChange(i, "targetKey", e.target.value)}
                            className={responseFieldErrors[i]?.targetKey ? 'border-red-500 bg-background' : 'bg-background'}
                          />
                          {responseFieldErrors[i]?.targetKey && (
                            <p className="text-red-500 text-xs mt-1">{responseFieldErrors[i].targetKey}</p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeResponseField(i)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 shrink-0"
                        >
                          ×
                        </Button>
                      </div>
                      <Input
                        placeholder="Description (Optional)"
                        value={field.description}
                        onChange={(e) => handleResponseFieldChange(i, "description", e.target.value)}
                        className="bg-background"
                      />
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addResponseField}
                  className="w-full"
                >
                  + Add Response Field
                </Button>
              </div>

              {/* Save Button */}
              <div className="pt-4">
                <Button 
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-brand-primary to-brand-primary-dark hover:opacity-90 text-white shadow-md"
                  size="lg"
                >
                  <Settings className="w-5 h-5 mr-2" />
                  Save Integration
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Key Benefits */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Key Benefits
            </h3>
          </div>

          {/* Benefits Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-6">
              <BenefitItem 
                icon={<Eye className="w-5 h-5 text-brand-primary" />}
                title="Real-Time Tracking"
                description="Customers can check order status instantly through the chatbot"
              />
              <BenefitItem 
                icon={<Bell className="w-5 h-5 text-brand-primary" />}
                title="Automated Notifications"
                description="Send proactive updates when order status changes"
              />
              <BenefitItem 
                icon={<TrendingDown className="w-5 h-5 text-brand-primary" />}
                title="Reduced Support Tickets"
                description="Fewer 'Where is my order?' inquiries to your team"
              />
              <BenefitItem 
                icon={<Package className="w-5 h-5 text-brand-primary" />}
                title="Multi-Carrier Support"
                description="Track shipments across multiple carriers and platforms"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function BenefitItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-0.5">{icon}</div>
      <div>
        <h4 className="text-sm text-brand-neutral-dark mb-1.5">{title}</h4>
        <p className="text-xs text-brand-neutral leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

// ==================== CONNECTED VIEW ====================
function ConnectedView({
  url,
  orderIdParam,
  httpMethod,
  headers,
  responseFields,
  lastUpdate,
  copiedUrl,
  setCopiedUrl,
  copiedOrderId,
  setCopiedOrderId
}: any) {
  const handleCopyUrl = () => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(true);
    enqueueSnackbar('API URL copied to clipboard', { variant: 'success' });
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleCopyOrderId = () => {
    navigator.clipboard.writeText(orderIdParam);
    setCopiedOrderId(true);
    enqueueSnackbar('Order ID Parameter copied to clipboard', { variant: 'success' });
    setTimeout(() => setCopiedOrderId(false), 2000);
  };

  // Format the last update date
  const formattedDate = lastUpdate 
    ? new Date(lastUpdate).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : 'N/A';

  return (
    <div className="space-y-6">
      {/* Connection Status Banner */}
      <Card className="shadow-sm border-border bg-brand-accent/5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-accent/10 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-brand-neutral-dark">Order Tracking Active</h4>
                <p className="text-sm text-brand-neutral">
                  Customers can now track orders through your chatbot
                </p>
              </div>
            </div>
            <Badge variant="outline" className="bg-brand-accent/10 text-brand-accent border-brand-accent/20">
              ACTIVE
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Configuration Display (Read-Only) */}
        <div className="space-y-6">
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <h4 className="text-brand-neutral-dark">Current Configuration</h4>
                <p className="text-sm text-brand-neutral">
                  Your order tracking integration settings
                </p>
              </div>

              {/* API URL Display with Copy */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">API URL</Label>
                <div className="flex items-center gap-2">
                  <div className="bg-muted p-3 rounded-lg border border-border flex-1 overflow-hidden">
                    <code className="text-xs text-brand-neutral-dark break-all">
                      {url}
                    </code>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopyUrl}
                    className="shrink-0"
                  >
                    {copiedUrl ? (
                      <Check className="w-4 h-4 text-brand-accent" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Order ID Parameter Display with Copy */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Order ID Parameter</Label>
                <div className="flex items-center gap-2">
                  <div className="bg-muted p-3 rounded-lg border border-border flex-1">
                    <code className="text-xs text-brand-neutral-dark">
                      {orderIdParam}
                    </code>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopyOrderId}
                    className="shrink-0"
                  >
                    {copiedOrderId ? (
                      <Check className="w-4 h-4 text-brand-accent" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* HTTP Method Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">HTTP Method</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <span className="text-sm text-brand-neutral-dark">
                    {httpMethod}
                  </span>
                </div>
              </div>

              {/* Headers Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Request Headers</Label>
                <div className="bg-muted p-4 rounded-lg border border-border space-y-2">
                  {headers.filter((h: any) => h.key && h.value).length > 0 ? (
                    headers.filter((h: any) => h.key && h.value).map((header: any, i: number) => (
                      <div key={i} className="flex items-center justify-between bg-background p-2 rounded border border-border">
                        <code className="text-xs text-brand-neutral-dark">{header.key}</code>
                        <code className="text-xs text-brand-neutral">:{header.value}</code>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-brand-neutral">No headers configured</p>
                  )}
                </div>
              </div>

              {/* Response Fields Display */}
              <div className="space-y-2">
                <Label className="text-sm text-brand-neutral">Response Field Mapping</Label>
                <div className="bg-muted p-4 rounded-lg border border-border space-y-3">
                  {responseFields.filter((f: any) => f.sourceKey && f.targetKey).length > 0 ? (
                    responseFields.filter((f: any) => f.sourceKey && f.targetKey).map((field: any, i: number) => (
                      <div key={i} className="bg-background p-3 rounded border border-border">
                        <div className="flex items-center gap-2 mb-1">
                          <code className="text-xs text-brand-primary">{field.sourceKey}</code>
                          <span className="text-xs text-brand-neutral">→</span>
                          <code className="text-xs text-brand-neutral-dark">{field.targetKey}</code>
                        </div>
                        {field.description && (
                          <p className="text-xs text-brand-neutral mt-1">{field.description}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-brand-neutral">No response fields configured</p>
                  )}
                </div>
              </div>

              {/* Last Updated Display */}
              <div className="space-y-2 pt-2 border-t border-border">
                <Label className="text-sm text-brand-neutral">Last Updated</Label>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <span className="text-sm text-brand-neutral-dark">
                    {formattedDate}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Setup Guide */}
        <div className="space-y-6">
          <div>
            <h3 className="text-brand-neutral-dark mb-2">
              Setup Guide
            </h3>
          </div>

          {/* Guide Card */}
          <Card className="shadow-lg border-border">
            <CardContent className="p-6 space-y-6">
              <GuideStep 
                number="1"
                icon={<Package className="w-4 h-4 text-brand-primary" />}
                title="Verify API Connection"
                description="Test your API endpoint to ensure it returns proper order tracking data with the configured field mappings"
              />
              <GuideStep 
                number="2"
                icon={<MapPin className="w-4 h-4 text-brand-primary" />}
                title="Configure Webhooks"
                description="Set up webhooks in your order management system to trigger real-time status updates to customers"
              />
              <GuideStep 
                number="3"
                icon={<Bell className="w-4 h-4 text-brand-primary" />}
                title="Test with Sample Order"
                description="Create a test order and verify that tracking information displays correctly in the chatbot interface"
              />
              <GuideStep 
                number="4"
                icon={<Clock className="w-4 h-4 text-brand-primary" />}
                title="Monitor Usage"
                description="Track customer queries and response accuracy in your analytics dashboard to optimize performance"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function GuideStep({ number, icon, title, description }: { number: string; icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-7 h-7 rounded-full bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white flex items-center justify-center shrink-0 text-sm">
        {number}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="shrink-0">{icon}</div>
          <h4 className="text-sm text-brand-neutral-dark">{title}</h4>
        </div>
        <p className="text-xs text-brand-neutral leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

// ==================== HELPER COMPONENTS ====================

// Loading Component
function Loading() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
    </div>
  );
}

// Contact Sales Admin Component
function ContactSalesAdmin({ integration_name }: { integration_name: string }) {
  return (
    <div className="p-6 xs:p-5 md:p-10">
      <Card className="shadow-lg border-border">
        <CardContent className="p-8 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-brand-primary" />
            </div>
            <h3 className="text-xl text-brand-neutral-dark mb-2">
              {integration_name} Not Available
            </h3>
            <p className="text-brand-neutral max-w-md mx-auto">
              This integration is not included in your current plan. Contact your sales admin to enable {integration_name} for your organization.
            </p>
          </div>
          <Button
            className="bg-gradient-to-r from-brand-primary to-brand-primary-dark hover:opacity-90 text-white"
            onClick={() => enqueueSnackbar('Contact request sent to admin', { variant: 'success' })}
          >
            Contact Sales Admin
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
