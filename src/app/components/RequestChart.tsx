import React, { useState } from 'react';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { PieChart } from '@mui/x-charts/PieChart';

// AI Reply Count Data
const aiReplyData = [
  { id: 0, label: 'Used', value: 15, color: '#006489' },
  { id: 1, label: 'Available', value: 85, color: '#10b981' },
];

// Static Reply Count Data  
const staticReplyData = [
  { id: 0, label: 'Used', value: 8, color: '#006489' },
  { id: 1, label: 'Available', value: 92, color: '#10b981' },
];

export default function RequestChart() {
  const [activeTab, setActiveTab] = useState('ai');
  
  const chartData = activeTab === 'ai' ? aiReplyData : staticReplyData;
  const tabTitle = activeTab === 'ai' ? 'AI Reply Count' : 'Static Reply Count';

  return (
    <Card className="p-6 shadow-lg border-0">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2">
          Request Usage
        </h3>
        <p className="text-brand-neutral text-sm">
          Usage breakdown of available reply types
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-brand-secondary mb-6">
          <TabsTrigger 
            value="ai" 
            className="data-[state=active]:bg-white data-[state=active]:text-brand-primary"
          >
            AI Reply Count
          </TabsTrigger>
          <TabsTrigger 
            value="static" 
            className="data-[state=active]:bg-white data-[state=active]:text-brand-primary"
          >
            Static Reply Count
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ai" className="mt-0">
          <div className="h-80 flex items-center justify-center">
            <PieChart
              series={[
                {
                  data: aiReplyData,
                  innerRadius: 30,
                  outerRadius: 100,
                  paddingAngle: 5,
                  cornerRadius: 5,
                  startAngle: 0,
                  endAngle: 360,
                  cx: 150,
                  cy: 150,
                }
              ]}
              width={300}
              height={300}
              margin={{ top: 20, bottom: 20, left: 20, right: 20 }}
              slotProps={{
                legend: {
                  hidden: true,
                },
              }}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3 mt-4">
            {aiReplyData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-brand-neutral-dark font-medium truncate">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="static" className="mt-0">
          <div className="h-80 flex items-center justify-center">
            <PieChart
              series={[
                {
                  data: staticReplyData,
                  innerRadius: 30,
                  outerRadius: 100,
                  paddingAngle: 5,
                  cornerRadius: 5,
                  startAngle: 0,
                  endAngle: 360,
                  cx: 150,
                  cy: 150,
                }
              ]}
              width={300}
              height={300}
              margin={{ top: 20, bottom: 20, left: 20, right: 20 }}
              slotProps={{
                legend: {
                  hidden: true,
                },
              }}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3 mt-4">
            {staticReplyData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-brand-neutral-dark font-medium truncate">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}