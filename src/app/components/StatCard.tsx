/*
 * (C) Copyright 2010-2025 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 *  These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

import React from "react";

interface StatCardProps {
    stat: {
        id: string;
        title: string;
        value: string | number;
        icon: React.ComponentType<any>;
        color: string;
        bgColor: string;
        glowStyle: string;
        valueColor?: string; // optional color class for primary value text
    };
}

export function StatCard({ stat }: Readonly<StatCardProps>) {
    const Icon = stat.icon;
    return (
        <div
            className="relative bg-background rounded-2xl border border-border hover:shadow-xl transition-all duration-300 p-6 group"
            style={{
                boxShadow: stat.glowStyle,
            }}
        >
            <div className="flex items-start justify-between">
                <div>
                    {/* Header */}
                    <h3 className="text-brand-neutral-dark font-medium text-sm tracking-wide mb-3">
                        {stat.title}
                    </h3>
                    {/* Primary Value - Focus Point */}
                    <div className="mb-2">
                        <div className={`text-5xl font-bold leading-none mb-1 group-hover:scale-105 transition-transform duration-300 ${stat.valueColor ?? "text-brand-neutral-dark"}`}>
                            {stat.value}
                        </div>
                    </div>
                </div>

                {/* Small Icon with 5% opacity background and gradient color */}
                <div className={` w-15 h-15  ${stat.bgColor} rounded-2xl flex items-center justify-center overflow-hidden`}>
                    {/* Icon with brand color */}
                    <div className="rounded p-1 flex items-center justify-center">
                        <Icon
                            size={30}
                            className={`${stat.color} w-full h-full`}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}