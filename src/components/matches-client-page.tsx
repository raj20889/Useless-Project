
"use client";

import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { HeartPulse, Sliders, Vote } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { getMatchCounts } from '@/app/actions';

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.1) return null; // Don't render label if slice is too small

  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" className="text-sm font-bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

interface MatchCounts {
    girls: number;
    boys: number;
}

interface MatchesClientPageProps {
  counts: MatchCounts;
}

export function MatchesClientPage({ counts: initialCounts }: MatchesClientPageProps) {
  const [counts, setCounts] = useState(initialCounts);

  useEffect(() => {
    const interval = setInterval(async () => {
      const newCounts = await getMatchCounts();
      setCounts(newCounts);
    }, 5000); // Refetch every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const { girls: girlsCount, boys: boysCount } = counts;

  const data = [
    { name: 'Girls', value: girlsCount, color: "hsl(var(--chart-1))" },
    { name: 'Boys', value: boysCount, color: "hsl(var(--chart-2))"  },
  ];
  
  const totalCount = girlsCount + boysCount;

  return (
    <div className="container mx-auto p-4 md:p-8 animate-in fade-in-50 duration-500">
      <div className="text-center mb-8 md:mb-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-primary">
          Useless Analytics
        </h1>
        <p className="mt-2 text-md md:text-lg text-muted-foreground">
          A deep dive into the science of uselessness. Trust us bro.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <Card className="bg-card/70 backdrop-blur-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Vote /> User Distribution</CardTitle>
            <CardDescription>How the battlefield is divided. Total: {totalCount}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 md:h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={renderCustomizedLabel}
                    outerRadius={100}
                    innerRadius={40}
                    paddingAngle={5}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
                    ))}
                  </Pie>
                   <Tooltip
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    contentStyle={{
                      backgroundColor: 'hsl(var(--background))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: 'var(--radius)',
                    }}
                  />
                  <Legend iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/70 backdrop-blur-lg flex flex-col justify-center items-center p-6 md:p-8 text-center">
            <h3 className="text-xl md:text-2xl font-bold">The Verdict Is In...</h3>
            <p className="text-3xl md:text-5xl font-bold my-4 md:my-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                {girlsCount > boysCount ? "Girls are winning!" : (boysCount > girlsCount ? "Boys are winning!" : "It's a tie!")}
            </p>
            <p className="text-sm md:text-base text-muted-foreground">
                With a staggering {Math.max(girlsCount, boysCount)} users, they are clearly more dedicated to the art of uselessness. Science has spoken.
            </p>
        </Card>

        <Card className="md:col-span-2 bg-card/70 backdrop-blur-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sliders /> Useless-o-Meter</CardTitle>
            <CardDescription>Overall uselessness index of our userbase.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 justify-center h-full pb-6 pt-2">
            <div className="flex justify-between text-xs md:text-sm text-muted-foreground">
              <span>Not Useless</span>
              <span>Extremely Useless</span>
            </div>
            <Progress value={73} className="h-3 md:h-4" />
            <p className="text-center text-md md:text-lg font-semibold mt-2">73% Useless! <span className="text-sm font-normal text-muted-foreground">(That's a good thing here)</span></p>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-2 bg-card/70 backdrop-blur-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><HeartPulse/> Top Useless Trait</CardTitle>
            <CardDescription>The most common reason for being the third wheel.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center h-full pb-6 pt-2">
            <p className="text-xl md:text-3xl font-bold text-center text-primary/90 p-4 rounded-lg bg-primary/10">"Just has chaotic vibes"</p>
            <p className="text-sm md:text-base text-muted-foreground mt-4 text-center">A classic for a reason. Embrace the chaos.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
