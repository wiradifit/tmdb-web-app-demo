// src/components/TopTabBar.tsx
"use client";
import React from "react";
import clsx from "clsx";

type Props = {
    tabs: { key: string; label: string }[];
    selected: string;
    onSelect: (key: string) => void;
};

export default function TopTabBar({ tabs, selected, onSelect }: Props) {
    return (
        <div className="sticky top-0 z-20 bg-white border-b">
            <div className="overflow-x-auto">
                <div className="flex gap-2 px-4 py-3">
                    {tabs.map((t) => {
                        const isActive = t.key === selected;
                        return (
                            <button
                                key={t.key}
                                onClick={() => onSelect(t.key)}
                                className={clsx(
                                    "whitespace-nowrap px-4 py-2 rounded-full transition",
                                    isActive ? "bg-sky-600 text-white" : "bg-gray-100 text-gray-700"
                                )}
                            >
                                {t.label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
