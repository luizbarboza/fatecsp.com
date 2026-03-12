import { campusData, normalizeText, type BuildingData } from "./campus-data"

type CampusInfoPanelProps = {
    data: BuildingData | null
    multipleResults: string[]
    searchQuery: string
    onClose: () => void
    onSelect: (key: string) => void
}

export function CampusInfoPanel({ data, multipleResults, searchQuery, onClose, onSelect }: CampusInfoPanelProps) {
    return (
        <aside className="w-80 lg:w-96 bg-background shadow-xl border-l flex flex-col z-40 slide-in overflow-y-auto shrink-0">
            <div className="p-4 bg-muted/30 border-b flex justify-between items-center sticky top-0">
                <h2 className={`text-lg font-bold ${data ? data.color : "text-foreground"}`}>
                    {data ? data.name : "Resultados da Pesquisa"}
                </h2>
                <button onClick={onClose} className="text-muted-foreground hover:text-destructive transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="p-4 flex-1">
                {data && (
                    <>
                        <p className="text-muted-foreground text-sm mb-4 italic">{data.description}</p>
                        <div className="space-y-3">
                            {data.floors.map((floor, i) => (
                                <div key={i} className="bg-muted/20 p-3 rounded-lg border">
                                    <h3 className="font-semibold text-sm border-b pb-1 mb-2">{floor.level}</h3>
                                    <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
                                        {floor.items.map((item, j) => {
                                            const q = normalizeText(searchQuery)
                                            const highlighted = q && normalizeText(item).includes(q)
                                            return (
                                                <li key={j}>
                                                    {highlighted
                                                        ? <span className="bg-yellow-200 text-yellow-900 font-semibold px-1 rounded">{item}</span>
                                                        : item
                                                    }
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {!data && multipleResults.length > 0 && (
                    <>
                        <p className="text-sm text-muted-foreground mb-3">Encontrado em {multipleResults.length} locais:</p>
                        <ul className="space-y-2">
                            {multipleResults.map(key => {
                                const b = campusData[key]
                                return (
                                    <li key={key}>
                                        <button
                                            onClick={() => onSelect(key)}
                                            className="w-full text-left p-3 rounded-lg bg-muted/20 hover:bg-muted/50 border transition-colors"
                                        >
                                            <span className={`font-semibold text-sm ${b.color}`}>{b.name}</span>
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    </>
                )}
            </div>
        </aside>
    )
}
