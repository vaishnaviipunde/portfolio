import { useState, useMemo } from 'react';
import { FileSpreadsheet, Search, ArrowUpDown } from 'lucide-react';
import {
  EV_KPIS,
  EV_STATE_DATA,
  EV_YEARLY_TREND,
  RE_MIX,
  type EvStateRow,
} from '../data/evExcelData';

type SheetTab = 'summary' | 'master' | 'chargers' | 'yearly';
type SortKey = 'state' | 'totalEvs' | 'chargers' | 'evToChargerRatio' | 'totalReMw' | 'penetration2026';

const fmt = (n: number) => n.toLocaleString('en-IN');

export function ExcelWorkbookViewer() {
  const [activeTab, setActiveTab] = useState<SheetTab>('summary');
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('totalEvs');
  const [sortAsc, setSortAsc] = useState(false);

  const top10EvStates = useMemo(
    () => [...EV_STATE_DATA].sort((a, b) => b.totalEvs - a.totalEvs).slice(0, 10),
    [],
  );

  const top5GapStates = useMemo(
    () => [...EV_STATE_DATA].sort((a, b) => b.evToChargerRatio - a.evToChargerRatio).slice(0, 5),
    [],
  );

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? EV_STATE_DATA.filter((r) => r.state.toLowerCase().includes(q))
      : [...EV_STATE_DATA];

    list.sort((a: EvStateRow, b: EvStateRow) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string' && typeof bv === 'string') {
        return sortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortAsc ? Number(av) - Number(bv) : Number(bv) - Number(av);
    });
    return list;
  }, [query, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === 'state');
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Excel-style Workbook Header */}
      <div className="bg-emerald-700 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
          <FileSpreadsheet className="w-4 h-4" />
          <span>India_EV_Boom_vs_Charging_Gap.xlsx</span>
        </div>
        <span className="text-[11px] font-mono text-emerald-100">
          36 States/UTs • 2020–2026 Dataset
        </span>
      </div>

      {/* Sheet Tabs */}
      <div className="bg-slate-100 border-b border-slate-200 px-3 pt-2 flex flex-wrap gap-1.5">
        {(
          [
            ['summary', 'Summary & KPIs'],
            ['master', 'State Master (36)'],
            ['chargers', 'Chargers & RE Mix'],
            ['yearly', '2020–2026 EV Sales'],
          ] as [SheetTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-t-lg border border-b-0 transition ${
              activeTab === id
                ? 'bg-white text-emerald-700 border-slate-200 font-semibold'
                : 'bg-slate-200/70 text-slate-600 border-transparent hover:bg-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-4 space-y-5">
        {activeTab === 'summary' && (
          <div className="space-y-5">
            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {EV_KPIS.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg bg-emerald-50/60 border border-emerald-200/70 p-3"
                >
                  <div className="text-[11px] font-medium text-emerald-800">
                    {kpi.label}
                  </div>
                  <div className="text-lg font-bold text-slate-900 mt-0.5 font-mono">
                    {kpi.value}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{kpi.sub}</div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {/* Top 10 States by Total EVs */}
              <div className="rounded-lg border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-3 py-2 border-b border-slate-200 text-xs font-semibold text-slate-800">
                  Top 10 States by Total EVs
                </div>
                <div className="divide-y divide-slate-100 text-xs">
                  {top10EvStates.map((row, idx) => (
                    <div
                      key={row.state}
                      className="px-3 py-1.5 flex items-center justify-between gap-2"
                    >
                      <span className="text-slate-700">
                        {idx + 1}. {row.state}
                      </span>
                      <span className="font-mono font-medium text-slate-900">
                        {fmt(row.totalEvs)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {/* Worst Charging Gap States */}
                <div className="rounded-lg border border-slate-200 overflow-hidden">
                  <div className="bg-slate-50 px-3 py-2 border-b border-slate-200 text-xs font-semibold text-slate-800">
                    Highest Charging Gap (EVs per Charger)
                  </div>
                  <div className="divide-y divide-slate-100 text-xs">
                    {top5GapStates.map((row) => (
                      <div
                        key={row.state}
                        className="px-3 py-1.5 flex items-center justify-between gap-2"
                      >
                        <span className="text-slate-700">{row.state}</span>
                        <span className="font-mono text-rose-600 font-semibold">
                          {row.evToChargerRatio.toLocaleString('en-IN')} EVs/charger
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Renewable Energy Mix */}
                <div className="rounded-lg border border-slate-200 overflow-hidden">
                  <div className="bg-slate-50 px-3 py-2 border-b border-slate-200 text-xs font-semibold text-slate-800">
                    Renewable Energy Mix (MW &amp; Share)
                  </div>
                  <div className="p-3 space-y-2 text-xs">
                    {RE_MIX.map((item) => (
                      <div key={item.source} className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-slate-700 font-medium">{item.source}</span>
                          <span className="font-mono text-slate-600">
                            {fmt(item.capacityMw)} MW ({item.sharePct}%)
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-600"
                            style={{ width: `${item.sharePct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Yearly EV Sales & Penetration Pivot */}
            <div className="rounded-lg border border-slate-200 overflow-x-auto">
              <div className="bg-slate-50 px-3 py-2 border-b border-slate-200 text-xs font-semibold text-slate-800">
                Yearly EV Sales &amp; Penetration (2020–2026)
              </div>
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50/70 text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-3 py-2 font-medium">Year</th>
                    <th className="px-3 py-2 font-medium text-right">Sum of EV Sales</th>
                    <th className="px-3 py-2 font-medium text-right">Avg State Penetration</th>
                    <th className="px-3 py-2 font-medium text-right">Weighted Penetration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {EV_YEARLY_TREND.map((y) => (
                    <tr key={y.year} className="hover:bg-slate-50">
                      <td className="px-3 py-1.5 font-sans font-medium text-slate-800">
                        {y.year}
                      </td>
                      <td className="px-3 py-1.5 text-right text-slate-900">
                        {fmt(y.sales)}
                      </td>
                      <td className="px-3 py-1.5 text-right text-emerald-700">
                        {y.avgPenetration.toFixed(2)}%
                      </td>
                      <td className="px-3 py-1.5 text-right text-blue-700">
                        {y.weightedPenetration.toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab !== 'summary' && (
          <div className="space-y-3">
            {/* Search Filter */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="relative flex-1 min-w-[200px] max-w-xs">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by state / UT..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-emerald-600"
                />
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                Showing {filteredRows.length} of {EV_STATE_DATA.length} rows (click headers to sort)
              </span>
            </div>

            {activeTab === 'master' && (
              <div className="max-h-80 overflow-auto rounded-lg border border-slate-200">
                <table className="w-full text-xs text-left whitespace-nowrap">
                  <thead className="bg-slate-100 text-slate-700 sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => toggleSort('state')}
                          className="inline-flex items-center gap-1 font-semibold hover:text-emerald-700"
                        >
                          State / UT <ArrowUpDown className="w-3 h-3" />
                        </button>
                      </th>
                      <th className="px-3 py-2 text-right font-semibold">2W</th>
                      <th className="px-3 py-2 text-right font-semibold">3W</th>
                      <th className="px-3 py-2 text-right font-semibold">4W</th>
                      <th className="px-3 py-2 text-right font-semibold">Commercial</th>
                      <th className="px-3 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => toggleSort('totalEvs')}
                          className="inline-flex items-center gap-1 font-semibold hover:text-emerald-700"
                        >
                          Total EVs <ArrowUpDown className="w-3 h-3" />
                        </button>
                      </th>
                      <th className="px-3 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => toggleSort('chargers')}
                          className="inline-flex items-center gap-1 font-semibold hover:text-emerald-700"
                        >
                          Chargers <ArrowUpDown className="w-3 h-3" />
                        </button>
                      </th>
                      <th className="px-3 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => toggleSort('evToChargerRatio')}
                          className="inline-flex items-center gap-1 font-semibold hover:text-emerald-700"
                        >
                          EVs/Charger <ArrowUpDown className="w-3 h-3" />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {filteredRows.map((r) => (
                      <tr key={r.state} className="hover:bg-emerald-50/40">
                        <td className="px-3 py-1.5 font-sans font-medium text-slate-800">
                          {r.state}
                        </td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.twoW)}</td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.threeW)}</td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.fourW)}</td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.commercial)}</td>
                        <td className="px-3 py-1.5 text-right font-semibold text-slate-900">
                          {fmt(r.totalEvs)}
                        </td>
                        <td className="px-3 py-1.5 text-right text-slate-700">{fmt(r.chargers)}</td>
                        <td className="px-3 py-1.5 text-right text-rose-600 font-semibold">
                          {r.evToChargerRatio}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'chargers' && (
              <div className="max-h-80 overflow-auto rounded-lg border border-slate-200">
                <table className="w-full text-xs text-left whitespace-nowrap">
                  <thead className="bg-slate-100 text-slate-700 sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="px-3 py-2 font-semibold">State / UT</th>
                      <th className="px-3 py-2 text-right font-semibold">Fast Chargers</th>
                      <th className="px-3 py-2 text-right font-semibold">Slow Chargers</th>
                      <th className="px-3 py-2 text-right font-semibold">Total Stations</th>
                      <th className="px-3 py-2 text-right font-semibold">Solar (MW)</th>
                      <th className="px-3 py-2 text-right font-semibold">Wind (MW)</th>
                      <th className="px-3 py-2 text-right font-semibold">Hydro (MW)</th>
                      <th className="px-3 py-2 text-right font-semibold">Bio (MW)</th>
                      <th className="px-3 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => toggleSort('totalReMw')}
                          className="inline-flex items-center gap-1 font-semibold hover:text-emerald-700"
                        >
                          Total RE (MW) <ArrowUpDown className="w-3 h-3" />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {filteredRows.map((r) => (
                      <tr key={r.state} className="hover:bg-emerald-50/40">
                        <td className="px-3 py-1.5 font-sans font-medium text-slate-800">
                          {r.state}
                        </td>
                        <td className="px-3 py-1.5 text-right text-slate-700">{fmt(r.fastChargers)}</td>
                        <td className="px-3 py-1.5 text-right text-slate-700">{fmt(r.slowChargers)}</td>
                        <td className="px-3 py-1.5 text-right font-semibold text-slate-900">
                          {fmt(r.chargers)}
                        </td>
                        <td className="px-3 py-1.5 text-right text-amber-700">{fmt(r.solarMw)}</td>
                        <td className="px-3 py-1.5 text-right text-sky-700">{fmt(r.windMw)}</td>
                        <td className="px-3 py-1.5 text-right text-blue-700">{fmt(r.hydroMw)}</td>
                        <td className="px-3 py-1.5 text-right text-emerald-700">{fmt(r.bioPowerMw)}</td>
                        <td className="px-3 py-1.5 text-right font-semibold text-slate-900">
                          {fmt(r.totalReMw)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'yearly' && (
              <div className="max-h-80 overflow-auto rounded-lg border border-slate-200">
                <table className="w-full text-xs text-left whitespace-nowrap">
                  <thead className="bg-slate-100 text-slate-700 sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="px-3 py-2 font-semibold">State / UT</th>
                      <th className="px-3 py-2 text-right font-semibold">2020</th>
                      <th className="px-3 py-2 text-right font-semibold">2021</th>
                      <th className="px-3 py-2 text-right font-semibold">2022</th>
                      <th className="px-3 py-2 text-right font-semibold">2023</th>
                      <th className="px-3 py-2 text-right font-semibold">2024</th>
                      <th className="px-3 py-2 text-right font-semibold">2025</th>
                      <th className="px-3 py-2 text-right font-semibold">2026</th>
                      <th className="px-3 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => toggleSort('penetration2026')}
                          className="inline-flex items-center gap-1 font-semibold hover:text-emerald-700"
                        >
                          2026 Pen % <ArrowUpDown className="w-3 h-3" />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {filteredRows.map((r) => (
                      <tr key={r.state} className="hover:bg-emerald-50/40">
                        <td className="px-3 py-1.5 font-sans font-medium text-slate-800">
                          {r.state}
                        </td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.sales2020)}</td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.sales2021)}</td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.sales2022)}</td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.sales2023)}</td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.sales2024)}</td>
                        <td className="px-3 py-1.5 text-right text-slate-600">{fmt(r.sales2025)}</td>
                        <td className="px-3 py-1.5 text-right font-semibold text-slate-900">
                          {fmt(r.sales2026)}
                        </td>
                        <td className="px-3 py-1.5 text-right font-semibold text-emerald-700">
                          {r.penetration2026.toFixed(2)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
