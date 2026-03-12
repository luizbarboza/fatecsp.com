const buildingIdMap: Record<string, string[]> = {
    santhiago: ["b-santhiago"],
    paula: ["b-paula", "b-ca"],
    oscar: ["b-oscar"],
    blocoA: ["b-blocoA"],
    blocoB: ["b-blocoB"],
    blocoCD: ["b-blocoC", "b-blocoD"],
    maffei: ["b-maffei"],
    ary: ["b-ary"],
    etec: ["b-etec"],
    blocoj: ["b-blocoj"],
    garagem: ["b-garagem"],
    labs: ["b-labs"],
    pos: ["b-pos", "b-salalab"],
    prefeitura: ["b-prefeitura"],
}

type BuildingGroupProps = {
    id: string
    buildingKey: string
    highlighted: boolean
    onSelect: (key: string) => void
    children: React.ReactNode
}

function BuildingGroup({ id, buildingKey, highlighted, onSelect, children }: BuildingGroupProps) {
    return (
        <g
            id={id}
            className={`building-group${highlighted ? " highlight" : ""}`}
            onClick={() => onSelect(buildingKey)}
        >
            {children}
        </g>
    )
}

type CampusMapSvgProps = {
    highlightedBuildings: Set<string>
    onSelect: (key: string) => void
}

export function CampusMapSvg({ highlightedBuildings, onSelect }: CampusMapSvgProps) {
    const isHighlighted = (svgId: string) => {
        for (const key of highlightedBuildings) {
            if ((buildingIdMap[key] ?? []).includes(svgId)) return true
        }
        return false
    }

    const bg = (svgId: string) => ({ highlighted: isHighlighted(svgId), onSelect })

    return (
        <svg
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 600 500"
            className="w-full max-w-4xl h-auto drop-shadow-xl bg-white border-2 border-border rounded-lg"
        >
            <rect x="0" y="0" width="600" height="500" fill="#f8fafc" />

            {/* Entrada Principal */}
            <rect x="40.75" y="442.538" fill="#dc2626" width="518.5" height="22.702" rx="4" />
            <text x="300" y="455" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="bold" fontSize="10" textAnchor="middle" dominantBaseline="middle">ENTRADA PRINCIPAL - AV. TIRADENTES</text>

            <BuildingGroup id="b-santhiago" buildingKey="santhiago" {...bg("b-santhiago")}>
                <rect className="building-shape color-santhiago" x="40.75" y="310.761" width="128" height="104" rx="2" />
                <text className="building-label" x="104.75" y="355">EDIFÍCIO SANTHIAGO</text>
                <text className="building-sublabel" x="104.75" y="370">Secretaria &amp; Biblioteca</text>
            </BuildingGroup>

            <BuildingGroup id="b-paula" buildingKey="paula" {...bg("b-paula")}>
                <rect className="building-shape color-paula" x="40.75" y="185.26" width="105.5" height="109" rx="2" />
                <text className="building-label" x="93.5" y="235">PAULA SOUZA</text>
                <text className="building-sublabel" x="93.5" y="250">Administração</text>
            </BuildingGroup>

            <BuildingGroup id="b-ca" buildingKey="paula" {...bg("b-ca")}>
                <rect className="building-shape color-paula" x="40" y="275.5" width="23.5" height="20" rx="2" />
                <text className="building-sublabel" x="51.75" y="286.5">CA</text>
            </BuildingGroup>

            <BuildingGroup id="b-oscar" buildingKey="oscar" {...bg("b-oscar")}>
                <rect className="building-shape color-oscar" x="40.75" y="73.76" width="147.5" height="94" rx="2" />
                <text className="building-label" x="114.5" y="115">OSCAR MACHADO</text>
                <text className="building-sublabel" x="114.5" y="130">Diretoria &amp; Transportes</text>
            </BuildingGroup>

            <BuildingGroup id="b-blocoC" buildingKey="blocoCD" {...bg("b-blocoC")}>
                <rect className="building-shape color-blococ" x="193.75" y="212.26" width="97.141" height="164" rx="2" />
                <text className="building-label" x="242.32" y="290">BLOCO C</text>
                <text className="building-sublabel" x="242.32" y="305">Anfiteatro</text>
            </BuildingGroup>

            <BuildingGroup id="b-blocoB" buildingKey="blocoB" {...bg("b-blocoB")}>
                <rect className="building-shape color-blocob" x="290.891" y="212.26" width="68.359" height="164" rx="2" />
                <text className="building-label" x="325.07" y="294">BLOCO B</text>
            </BuildingGroup>

            <BuildingGroup id="b-blocoA" buildingKey="blocoA" {...bg("b-blocoA")}>
                <rect className="building-shape color-blocoa" x="359.25" y="212.26" width="62.5" height="164" rx="2" />
                <text className="building-label" x="390.5" y="294">BLOCO A</text>
            </BuildingGroup>

            <BuildingGroup id="b-blocoD" buildingKey="blocoCD" {...bg("b-blocoD")}>
                <rect className="building-shape color-paula" x="371.25" y="172.26" width="68" height="25.5" rx="2" />
                <text className="building-label" x="405.25" y="185">BLOCO D</text>
            </BuildingGroup>

            <BuildingGroup id="b-maffei" buildingKey="maffei" {...bg("b-maffei")}>
                <rect className="building-shape color-paula" x="371.25" y="82.76" width="87.5" height="89.5" rx="2" />
                <text className="building-label" x="415" y="120">ED. MAFFEI</text>
                <text className="building-sublabel" x="415" y="135">Salas Noturnas</text>
            </BuildingGroup>

            <BuildingGroup id="b-ary" buildingKey="ary" {...bg("b-ary")}>
                <rect className="building-shape color-paula" x="296.75" y="80.26" width="57.5" height="78.5" rx="2" />
                <text className="building-label" x="325.5" y="115">ARY TORRES</text>
                <text className="building-sublabel" x="325.5" y="128">ETESP</text>
            </BuildingGroup>

            <BuildingGroup id="b-etec" buildingKey="etec" {...bg("b-etec")}>
                <rect className="building-shape color-paula" x="296.75" y="172.26" width="57.5" height="20" rx="2" />
                <text className="building-sublabel" x="325.5" y="182.26">ETEC SP</text>
            </BuildingGroup>

            <BuildingGroup id="b-pos" buildingKey="pos" {...bg("b-pos")}>
                <rect className="building-shape color-paula" x="500.5" y="81.5" width="58" height="92" rx="2" />
                <text className="building-sublabel" x="529.5" y="122.5">PÓS</text>
                <text className="building-sublabel" x="529.5" y="132.5">GRADUAÇÃO</text>
            </BuildingGroup>

            <BuildingGroup id="b-salalab" buildingKey="pos" {...bg("b-salalab")}>
                <rect className="building-shape color-paula" x="468.75" y="142.76" width="32.5" height="29.5" rx="2" />
                <text className="building-sublabel" x="485" y="157.5">LAB</text>
            </BuildingGroup>

            <BuildingGroup id="b-blocoj" buildingKey="blocoj" {...bg("b-blocoj")}>
                <rect className="building-shape color-paula" x="212.25" y="73.76" width="66" height="23.5" rx="2" />
                <text className="building-sublabel" x="245.25" y="85.5">BLOCO J / AD</text>
            </BuildingGroup>

            <BuildingGroup id="b-labs" buildingKey="labs" {...bg("b-labs")}>
                <rect className="building-shape color-paula" x="168.75" y="34.76" width="270.5" height="24.5" rx="2" />
                <text className="building-sublabel" x="304" y="47">FAIXA DE LABORATÓRIOS / OFICINA</text>
            </BuildingGroup>

            <BuildingGroup id="b-garagem" buildingKey="garagem" {...bg("b-garagem")}>
                <rect className="building-shape color-paula" x="449.25" y="34.76" width="110" height="30.5" rx="2" />
                <text className="building-sublabel" x="504.25" y="50">GARAGEM / CEETEPS</text>
            </BuildingGroup>

            <BuildingGroup id="b-prefeitura" buildingKey="prefeitura" {...bg("b-prefeitura")}>
                <rect className="building-shape color-prefeitura" x="439.25" y="172.26" width="120" height="242.5" rx="2" />
                <text className="building-label" x="499.25" y="285">PRÉDIO DA</text>
                <text className="building-label" x="499.25" y="300">PREFEITURA</text>
            </BuildingGroup>
        </svg>
    )
}
