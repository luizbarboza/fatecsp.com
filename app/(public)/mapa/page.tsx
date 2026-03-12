"use client"

import { useState, useCallback } from "react"
import { campusData, normalizeText } from "./campus-data"
import { CampusMapSvg } from "./campus-map-svg"
import { CampusInfoPanel } from "./campus-info-panel"

export default function MapaPage() {
    const [selectedBuilding, setSelectedBuilding] = useState<string | null>(null)
    const [highlightedBuildings, setHighlightedBuildings] = useState<Set<string>>(new Set())
    const [searchQuery, setSearchQuery] = useState("")
    const [multipleResults, setMultipleResults] = useState<string[]>([])

    const selectBuilding = useCallback((id: string) => {
        setSelectedBuilding(id)
        setMultipleResults([])
        if (!searchQuery) setHighlightedBuildings(new Set([id]))
    }, [searchQuery])

    const closePanel = useCallback(() => {
        setSelectedBuilding(null)
        setMultipleResults([])
        if (!searchQuery) setHighlightedBuildings(new Set())
    }, [searchQuery])

    const handleSearch = useCallback((value: string) => {
        setSearchQuery(value)
        const query = normalizeText(value)

        if (!query) {
            setHighlightedBuildings(new Set())
            setSelectedBuilding(null)
            setMultipleResults([])
            return
        }

        const found = Object.keys(campusData).filter(key => {
            const b = campusData[key]
            const searchable = normalizeText(
                b.name + " " + b.description + " " +
                b.floors.map(f => f.level + " " + f.items.join(" ")).join(" ")
            )
            return searchable.includes(query)
        })

        setHighlightedBuildings(new Set(found))

        if (found.length === 1) {
            setSelectedBuilding(found[0])
            setMultipleResults([])
        } else if (found.length > 1) {
            setMultipleResults(found)
            setSelectedBuilding(null)
        } else {
            setSelectedBuilding(null)
            setMultipleResults([])
        }
    }, [])

    const panelOpen = selectedBuilding !== null || multipleResults.length > 0
    const data = selectedBuilding ? campusData[selectedBuilding] : null

    return (
        <>
            <style>{`
                .building-group { cursor: pointer; transition: all 0.2s ease; }
                .building-shape { fill: #e2e8f0; stroke: #94a3b8; stroke-width: 1.5; transition: all 0.2s ease; }
                .building-label { font-family: sans-serif; font-size: 10px; font-weight: bold; fill: #475569; text-anchor: middle; dominant-baseline: middle; pointer-events: none; }
                .building-sublabel { font-family: sans-serif; font-size: 7px; fill: #64748b; text-anchor: middle; dominant-baseline: middle; pointer-events: none; }
                .building-group:hover .building-shape { fill: #cbd5e1; stroke: #64748b; stroke-width: 2.5; }
                .building-group:hover .building-label { fill: #1e293b; }
                .building-group.highlight .building-shape { animation: pulse-fill 1.5s infinite; stroke: #2563eb; stroke-width: 3; }
                @keyframes pulse-fill { 0% { fill: #bfdbfe; } 50% { fill: #93c5fd; } 100% { fill: #bfdbfe; } }
                .color-santhiago { fill: #fef08a; stroke: #eab308; }
                .color-paula { fill: #ffffff; stroke: #cbd5e1; }
                .color-oscar { fill: #e0e7ff; stroke: #a5b4fc; }
                .color-blocoa { fill: #fde047; stroke: #ca8a04; }
                .color-blocob { fill: #fbcfe8; stroke: #db2777; }
                .color-blococ { fill: #ffffff; stroke: #94a3b8; }
                .color-prefeitura { fill: #f1f5f9; stroke: #cbd5e1; }
                .slide-in { animation: slideIn 0.3s ease-out forwards; }
                @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
            `}</style>

            <div className="flex flex-col" style={{ height: "calc(100vh - 7rem)" }}>
                {/* Search bar */}
                <div className="border-b bg-background px-4 py-3">
                    <div className="container mx-auto">
                        <div className="relative max-w-md">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => handleSearch(e.target.value)}
                                placeholder="Pesquisar salas, edifícios..."
                                className="w-full px-4 py-2 pr-10 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                            />
                            <svg className="w-4 h-4 absolute right-3 top-2.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Map + Panel */}
                <div className="flex flex-1 overflow-hidden">
                    <div className="flex-1 overflow-auto flex items-start justify-center p-4 md:p-8 bg-muted/30">
                        <CampusMapSvg
                            highlightedBuildings={highlightedBuildings}
                            onSelect={selectBuilding}
                        />
                    </div>

                    {panelOpen && (
                        <CampusInfoPanel
                            data={data}
                            multipleResults={multipleResults}
                            searchQuery={searchQuery}
                            onClose={closePanel}
                            onSelect={selectBuilding}
                        />
                    )}
                </div>
            </div>
        </>
    )
}
