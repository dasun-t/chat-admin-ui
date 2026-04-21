import React, { useState } from "react";
import { InternalConsultationIcon } from "./InternalConsultationIcon";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export default function InternalConsultationIconShowcase() {
  const [darkMode, setDarkMode] = useState(false);
  const [showAnimated, setShowAnimated] = useState(false);
  const [animationType, setAnimationType] = useState<"rotate" | "pulse" | "glow" | "breathe" | "spin-reverse" | "wobble">("rotate");

  const variants = [
    {
      id: "conic",
      name: "Angular Gradient (4-way)",
      description: "Four-quadrant angular gradient with screen blend",
      recommended: true,
    },
    {
      id: "conic-smooth",
      name: "Smooth Angular (8-way)",
      description: "Eight-section smooth angular gradient",
      recommended: false,
    },
    {
      id: "conic-vibrant",
      name: "Vibrant Angular",
      description: "High contrast angular gradient with vibrant colors",
      recommended: false,
    },
    {
      id: "conic-dual",
      name: "Dual Angular",
      description: "Two opposing diagonal gradients",
      recommended: false,
    },
    {
      id: "conic-triple",
      name: "Triple Angular",
      description: "Three overlapping angular gradients",
      recommended: false,
    },
  ] as const;

  const animations = [
    {
      id: "rotate",
      name: "Rotate",
      description: "Smooth clockwise rotation",
    },
    {
      id: "spin-reverse",
      name: "Spin Reverse",
      description: "Counter-clockwise rotation",
    },
    {
      id: "pulse",
      name: "Pulse",
      description: "Scale in and out",
    },
    {
      id: "glow",
      name: "Glow",
      description: "Opacity fade in/out",
    },
    {
      id: "breathe",
      name: "Breathe",
      description: "Combined scale and opacity",
    },
    {
      id: "wobble",
      name: "Wobble",
      description: "Gentle rotation wobble",
    },
  ] as const;

  return (
    <div className={`min-h-screen p-8 ${darkMode ? "dark bg-background" : "bg-gray-50"}`}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
                Internal Consultation Icon Showcase
              </h1>
              <p className="text-brand-neutral">
                Angular gradient circular icons with brand colors and animation options
              </p>
            </div>
            
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <Switch
                  id="animated"
                  checked={showAnimated}
                  onCheckedChange={setShowAnimated}
                />
                <Label htmlFor="animated">Animated</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="dark-mode"
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                />
                <Label htmlFor="dark-mode">Dark Mode</Label>
              </div>
            </div>
          </div>

          {/* Color Reference */}
          <Card className="p-4">
            <h3 className="font-semibold mb-3 text-brand-neutral-dark">
              Brand Color Palette
            </h3>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#00FCDE]" />
                <span className="text-sm">#00FCDE - Cyan</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#27CDF1]" />
                <span className="text-sm">#27CDF1 - Blue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#BD00FF]" />
                <span className="text-sm">#BD00FF - Purple</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#8E3AFA]" />
                <span className="text-sm">#8E3AFA - Deep Purple</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#006489]" />
                <span className="text-sm">#006489 - Brand Primary</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs for Variants and Animations */}
        <Tabs defaultValue="variants" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="variants">Gradient Variants</TabsTrigger>
            <TabsTrigger value="animations">Animation Styles</TabsTrigger>
          </TabsList>

          {/* Variants Tab */}
          <TabsContent value="variants" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {variants.map((variant) => (
                <Card key={variant.id} className="p-6 relative">
                  {variant.recommended && (
                    <Badge className="absolute top-4 right-4 bg-brand-accent">
                      Recommended
                    </Badge>
                  )}
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg text-brand-neutral-dark mb-1">
                        {variant.name}
                      </h3>
                      <p className="text-sm text-brand-neutral">
                        {variant.description}
                      </p>
                    </div>

                    {/* Icon Display - Large */}
                    <div className="flex items-center justify-center p-8 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-lg">
                      <InternalConsultationIcon
                        variant={variant.id as any}
                        size={80}
                        animated={showAnimated}
                        animationType={animationType}
                      />
                    </div>

                    {/* Size Variations */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-medium text-brand-neutral uppercase">
                        Size Variations
                      </h4>
                      <div className="flex items-center justify-around p-4 bg-white dark:bg-gray-800 rounded border border-border">
                        <InternalConsultationIcon
                          variant={variant.id as any}
                          size={20}
                          animated={showAnimated}
                          animationType={animationType}
                        />
                        <InternalConsultationIcon
                          variant={variant.id as any}
                          size={32}
                          animated={showAnimated}
                          animationType={animationType}
                        />
                        <InternalConsultationIcon
                          variant={variant.id as any}
                          size={48}
                          animated={showAnimated}
                          animationType={animationType}
                        />
                        <InternalConsultationIcon
                          variant={variant.id as any}
                          size={64}
                          animated={showAnimated}
                          animationType={animationType}
                        />
                      </div>
                    </div>

                    {/* Style Variations */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-medium text-brand-neutral uppercase">
                        Filled vs Outlined (Thick Ring)
                      </h4>
                      <div className="flex items-center justify-around p-4 bg-white dark:bg-gray-800 rounded border border-border">
                        <div className="text-center">
                          <InternalConsultationIcon
                            variant={variant.id as any}
                            size={48}
                            style="filled"
                            animated={showAnimated}
                            animationType={animationType}
                          />
                          <p className="text-xs mt-2 text-brand-neutral">Filled</p>
                        </div>
                        <div className="text-center">
                          <InternalConsultationIcon
                            variant={variant.id as any}
                            size={48}
                            style="outlined"
                            animated={showAnimated}
                            animationType={animationType}
                          />
                          <p className="text-xs mt-2 text-brand-neutral">Outlined</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Animations Tab */}
          <TabsContent value="animations" className="space-y-6 mt-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 text-brand-neutral-dark">
                Animation Type Selector
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                {animations.map((anim) => (
                  <Button
                    key={anim.id}
                    variant={animationType === anim.id ? "default" : "outline"}
                    onClick={() => setAnimationType(anim.id as any)}
                    className="justify-start"
                  >
                    {anim.name}
                  </Button>
                ))}
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {animations.map((anim) => (
                <Card key={anim.id} className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg text-brand-neutral-dark mb-1">
                        {anim.name}
                      </h3>
                      <p className="text-sm text-brand-neutral">
                        {anim.description}
                      </p>
                    </div>

                    {/* Animation Demo - Filled */}
                    <div className="flex items-center justify-center p-8 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-lg">
                      <InternalConsultationIcon
                        variant="conic"
                        size={80}
                        animated={true}
                        animationType={anim.id as any}
                        style="filled"
                      />
                    </div>

                    {/* Animation Demo - Outlined */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-medium text-brand-neutral uppercase">
                        Outlined Version
                      </h4>
                      <div className="flex items-center justify-center p-6 bg-white dark:bg-gray-800 rounded border border-border">
                        <InternalConsultationIcon
                          variant="conic"
                          size={64}
                          animated={true}
                          animationType={anim.id as any}
                          style="outlined"
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Usage Examples */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-brand-neutral-dark">
            Usage Examples
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sidebar Usage */}
            <div className="space-y-3">
              <h3 className="font-medium text-brand-neutral-dark">
                In Sidebar (24px)
              </h3>
              <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-border">
                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer transition-colors">
                  <InternalConsultationIcon
                    variant="conic"
                    size={24}
                    animated={showAnimated}
                    animationType={animationType}
                  />
                  <span className="text-brand-neutral-dark">Internal Consultation</span>
                </div>
              </div>
            </div>

            {/* Button Usage */}
            <div className="space-y-3">
              <h3 className="font-medium text-brand-neutral-dark">
                In Button (20px)
              </h3>
              <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-border">
                <Button className="gap-2">
                  <InternalConsultationIcon
                    variant="conic"
                    size={20}
                    animated={showAnimated}
                    animationType={animationType}
                  />
                  Start Consultation
                </Button>
              </div>
            </div>

            {/* Card Header Usage */}
            <div className="space-y-3">
              <h3 className="font-medium text-brand-neutral-dark">
                In Card Header (32px)
              </h3>
              <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <InternalConsultationIcon
                    variant="conic"
                    size={32}
                    animated={showAnimated}
                    animationType={animationType}
                  />
                  <div>
                    <h4 className="font-semibold text-brand-neutral-dark">
                      Sales Support AI
                    </h4>
                    <p className="text-sm text-brand-neutral">
                      Internal Persona
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Empty State Usage */}
            <div className="space-y-3">
              <h3 className="font-medium text-brand-neutral-dark">
                In Empty State (64px)
              </h3>
              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-border text-center">
                <div className="inline-flex items-center justify-center mb-3">
                  <InternalConsultationIcon
                    variant="conic"
                    size={64}
                    animated={showAnimated}
                    animationType={animationType}
                  />
                </div>
                <p className="text-sm text-brand-neutral">
                  No active consultations
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Code Snippets */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-brand-neutral-dark">
            Code Examples
          </h2>
          
          <div className="space-y-4">
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <div className="text-green-400 mb-2">// Basic usage</div>
              <div>{"<InternalConsultationIcon "}</div>
              <div className="pl-4">{"variant=\"conic\" "}</div>
              <div className="pl-4">{"size={24} "}</div>
              <div className="pl-4">{"animated={false} "}</div>
              <div>{"/>"}</div>
            </div>

            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <div className="text-green-400 mb-2">// With animation and styling</div>
              <div>{"<InternalConsultationIcon "}</div>
              <div className="pl-4">{"variant=\"conic\" "}</div>
              <div className="pl-4">{"size={32} "}</div>
              <div className="pl-4">{"animated={true} "}</div>
              <div className="pl-4">{"animationType=\"rotate\" "}</div>
              <div className="pl-4">{"style=\"outlined\" "}</div>
              <div>{"/>"}</div>
            </div>

            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <div className="text-green-400 mb-2">// All variants</div>
              <div className="text-gray-400">
                {`// Variants: "conic" | "conic-smooth" | "conic-vibrant" | "conic-dual" | "conic-triple"`}
              </div>
              <div className="text-gray-400 mt-2">
                {`// Animations: "rotate" | "spin-reverse" | "pulse" | "glow" | "breathe" | "wobble"`}
              </div>
            </div>
          </div>
        </Card>

        {/* Recommendations */}
        <Card className="p-6 bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 border-brand-primary/20">
          <h2 className="text-xl font-semibold mb-4 text-brand-neutral-dark">
            💡 Recommendations
          </h2>
          
          <div className="space-y-3 text-brand-neutral-dark">
            <div className="flex items-start gap-2">
              <span className="text-brand-accent font-bold">✓</span>
              <p>
                <strong>Angular Gradient (4-way)</strong> is recommended for the best balance 
                of color and visual interest
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-brand-accent font-bold">✓</span>
              <p>
                Use <strong>outlined style</strong> with the thicker ring (12px stroke) for better 
                visibility on colored backgrounds
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-brand-accent font-bold">✓</span>
              <p>
                Use <strong>24px</strong> size for sidebar navigation
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-brand-accent font-bold">✓</span>
              <p>
                Enable <strong>"rotate" animation</strong> for active consultation states
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-brand-accent font-bold">✓</span>
              <p>
                Use <strong>"pulse" or "breathe"</strong> animations for notifications or alerts
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-brand-accent font-bold">✓</span>
              <p>
                The gradient colors match your Internal Chat styling for visual consistency
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}