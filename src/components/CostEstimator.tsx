import { useState, useMemo } from 'react';
import { Calculator, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { PageId } from '../types';

interface CostEstimatorProps {
  onNavigate: (page: PageId, preselectedService?: string, estimatorSummary?: string) => void;
}

interface EstimatorServiceOption {
  id: string;
  label: string;
  description: string;
}

const SERVICE_OPTIONS: EstimatorServiceOption[] = [
  {
    id: 'striping',
    label: 'Asphalt Striping & Layout',
    description: 'Parking stalls, directional arrows, crosswalks, and lane lines',
  },
  {
    id: 'ada',
    label: 'ADA Compliance Markings',
    description: 'Accessible stalls, striped access aisles, and blue-and-white symbols',
  },
  {
    id: 'thermoplastic',
    label: 'Thermoplastic Line Striping',
    description: 'Heavy-duty heated markings for high-traffic lanes and crosswalks',
  },
  {
    id: 'sealcoating',
    label: 'Asphalt Sealcoating',
    description: 'Protective surface coat shielding asphalt from UV and moisture',
  },
  {
    id: 'repair',
    label: 'Crack Sealing & Patch Work',
    description: 'Preventive crack sealing and targeted asphalt/concrete patching',
  },
];

export function CostEstimator({ onNavigate }: CostEstimatorProps) {
  const [dimensionMode, setDimensionMode] = useState<'lw' | 'sqft'>('lw');
  const [lengthFt, setLengthFt] = useState<number>(150);
  const [widthFt, setWidthFt] = useState<number>(100);
  const [directSqFt, setDirectSqFt] = useState<number>(15000);
  const [stallCount, setStallCount] = useState<number>(40);
  const [adaStalls, setAdaStalls] = useState<number>(2);
  const [repairIntensity, setRepairIntensity] = useState<'light' | 'moderate' | 'heavy'>('light');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'striping',
    'sealcoating',
  ]);

  const totalSqFt = useMemo(() => {
    if (dimensionMode === 'lw') {
      const l = Math.max(0, Number.isFinite(lengthFt) ? lengthFt : 0);
      const w = Math.max(0, Number.isFinite(widthFt) ? widthFt : 0);
      return Math.round(l * w);
    }
    return Math.max(0, Math.round(Number.isFinite(directSqFt) ? directSqFt : 0));
  }, [dimensionMode, lengthFt, widthFt, directSqFt]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const lineItems: { label: string; min: number; max: number }[] = [];
    const safeStalls = Math.max(0, stallCount);
    const safeAda = Math.max(0, adaStalls);

    if (selectedServices.includes('striping')) {
      const baseMin = Math.max(450, Math.round(safeStalls * 11 + totalSqFt * 0.015));
      const baseMax = Math.max(650, Math.round(baseMin * 1.3));
      lineItems.push({
        label: 'Asphalt Striping & Layout',
        min: baseMin,
        max: baseMax,
      });
    }

    if (selectedServices.includes('ada')) {
      const min = Math.max(250, safeAda * 165);
      const max = Math.max(375, safeAda * 235);
      lineItems.push({
        label: 'ADA Compliance Markings',
        min,
        max,
      });
    }

    if (selectedServices.includes('thermoplastic')) {
      const linearEstimate = Math.max(200, Math.round(Math.sqrt(totalSqFt) * 3.5));
      const min = Math.round(linearEstimate * 2.25);
      const max = Math.round(linearEstimate * 3.25);
      lineItems.push({
        label: 'Thermoplastic Line Striping',
        min,
        max,
      });
    }

    if (selectedServices.includes('sealcoating')) {
      const min = Math.max(650, Math.round(totalSqFt * 0.16));
      const max = Math.max(900, Math.round(totalSqFt * 0.24));
      lineItems.push({
        label: 'Asphalt Sealcoating',
        min,
        max,
      });
    }

    if (selectedServices.includes('repair')) {
      const factor =
        repairIntensity === 'light'
          ? { min: 0.04, max: 0.08, floorMin: 350, floorMax: 550 }
          : repairIntensity === 'moderate'
          ? { min: 0.08, max: 0.15, floorMin: 650, floorMax: 1100 }
          : { min: 0.14, max: 0.24, floorMin: 1100, floorMax: 1850 };

      const min = Math.max(factor.floorMin, Math.round(totalSqFt * factor.min));
      const max = Math.max(factor.floorMax, Math.round(totalSqFt * factor.max));
      lineItems.push({
        label: 'Crack Sealing & Patch Work',
        min,
        max,
      });
    }

    const totalMin = lineItems.reduce((acc, item) => acc + item.min, 0);
    const totalMax = lineItems.reduce((acc, item) => acc + item.max, 0);

    return {
      lineItems,
      totalMin,
      totalMax,
    };
  }, [selectedServices, totalSqFt, stallCount, adaStalls, repairIntensity]);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);

  const handleReset = () => {
    setDimensionMode('lw');
    setLengthFt(150);
    setWidthFt(100);
    setDirectSqFt(15000);
    setStallCount(40);
    setAdaStalls(2);
    setRepairIntensity('light');
    setSelectedServices(['striping', 'sealcoating']);
  };

  const handleRequestFormalQuote = () => {
    const selectedLabels = SERVICE_OPTIONS.filter((s) =>
      selectedServices.includes(s.id)
    ).map((s) => s.label);

    const summary = `Estimator Input: ${totalSqFt.toLocaleString()} sq ft lot${
      dimensionMode === 'lw' ? ` (${lengthFt}ft x ${widthFt}ft)` : ''
    }, ~${stallCount} stalls, ${adaStalls} ADA stalls. Selected services: ${
      selectedLabels.join(', ') || 'None selected'
    }. Preliminary range: ${formatCurrency(estimate.totalMin)} - ${formatCurrency(
      estimate.totalMax
    )}.`;

    const serviceValueMap: Record<string, string> = {
      striping: 'Parking Lot & Road Striping',
      ada: 'ADA Compliance Markings',
      thermoplastic: 'Thermoplastic Line Striping',
      sealcoating: 'Asphalt Sealcoating',
      repair: 'Asphalt & Concrete Patch Work',
    };

    const primaryService =
      selectedServices.length === 1
        ? serviceValueMap[selectedServices[0]] || 'Multiple Pavement Services'
        : 'Multiple Pavement Services';

    onNavigate('contact', primaryService, summary);
  };

  return (
    <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
      <div className="bg-zinc-950 text-white px-6 sm:px-8 py-6 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-md bg-yellow-400 text-zinc-950 flex items-center justify-center shrink-0 mt-0.5">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Interactive Pavement Cost Estimator
            </h2>
            <p className="text-sm text-zinc-300 mt-0.5">
              Enter your parking lot dimensions and select services for an
              instant planning range.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-700 rounded-md hover:bg-zinc-800 transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Inputs</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Inputs Column */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-8 border-b lg:border-b-0 lg:border-r border-zinc-200">
          {/* Step 1: Dimensions */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="font-display text-base font-bold text-zinc-900">
                01. Parking Lot Dimensions
              </h3>

              <div className="inline-flex items-center p-1 bg-zinc-100 border border-zinc-200 rounded-md self-start">
                <button
                  type="button"
                  onClick={() => setDimensionMode('lw')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                    dimensionMode === 'lw'
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  Length × Width
                </button>
                <button
                  type="button"
                  onClick={() => setDimensionMode('sqft')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                    dimensionMode === 'sqft'
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  Total Sq. Ft.
                </button>
              </div>
            </div>

            {dimensionMode === 'lw' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="est-length"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
                  >
                    Lot Length (Feet)
                  </label>
                  <input
                    id="est-length"
                    type="number"
                    min={10}
                    max={5000}
                    value={lengthFt}
                    onChange={(e) => setLengthFt(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-300 rounded-md text-zinc-900 tabular-nums focus:outline-none focus:bg-white focus:border-zinc-900"
                  />
                </div>
                <div>
                  <label
                    htmlFor="est-width"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
                  >
                    Lot Width (Feet)
                  </label>
                  <input
                    id="est-width"
                    type="number"
                    min={10}
                    max={5000}
                    value={widthFt}
                    onChange={(e) => setWidthFt(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-300 rounded-md text-zinc-900 tabular-nums focus:outline-none focus:bg-white focus:border-zinc-900"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="est-sqft"
                  className="block text-xs font-semibold text-zinc-700 mb-1.5"
                >
                  Approximate Lot Area (Square Feet)
                </label>
                <input
                  id="est-sqft"
                  type="number"
                  min={500}
                  max={500000}
                  step={500}
                  value={directSqFt}
                  onChange={(e) => setDirectSqFt(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-300 rounded-md text-zinc-900 tabular-nums focus:outline-none focus:bg-white focus:border-zinc-900"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label
                  htmlFor="est-stalls"
                  className="block text-xs font-semibold text-zinc-700 mb-1.5"
                >
                  Estimated Standard Parking Stalls
                </label>
                <input
                  id="est-stalls"
                  type="number"
                  min={0}
                  max={2000}
                  value={stallCount}
                  onChange={(e) => setStallCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-300 rounded-md text-zinc-900 tabular-nums focus:outline-none focus:bg-white focus:border-zinc-900"
                />
              </div>
              <div>
                <label
                  htmlFor="est-ada"
                  className="block text-xs font-semibold text-zinc-700 mb-1.5"
                >
                  ADA Accessible Stalls Needed
                </label>
                <input
                  id="est-ada"
                  type="number"
                  min={0}
                  max={100}
                  value={adaStalls}
                  onChange={(e) => setAdaStalls(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-300 rounded-md text-zinc-900 tabular-nums focus:outline-none focus:bg-white focus:border-zinc-900"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Select Services */}
          <div className="space-y-4 pt-6 border-t border-zinc-200">
            <h3 className="font-display text-base font-bold text-zinc-900">
              02. Select Required Services
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICE_OPTIONS.map((option) => {
                const isSelected = selectedServices.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => toggleService(option.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-4 rounded-md border transition-colors flex items-start gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-zinc-950 text-white border-zinc-950'
                        : 'bg-zinc-50 text-zinc-900 border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-yellow-400 text-zinc-950'
                          : 'bg-white border border-zinc-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </span>
                    <span className="space-y-1">
                      <span className="block text-sm font-semibold">
                        {option.label}
                      </span>
                      <span
                        className={`block text-xs leading-relaxed ${
                          isSelected ? 'text-zinc-300' : 'text-zinc-500'
                        }`}
                      >
                        {option.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedServices.includes('repair') && (
              <div className="pt-2">
                <span className="block text-xs font-semibold text-zinc-700 mb-2">
                  Estimated Surface Repair Extent
                </span>
                <div className="inline-flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'light', label: 'Minor Cracks' },
                      { id: 'moderate', label: 'Moderate Cracks & Patching' },
                      { id: 'heavy', label: 'Extensive Pothole & Patch Work' },
                    ] as const
                  ).map((level) => (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setRepairIntensity(level.id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                        repairIntensity === level.id
                          ? 'bg-yellow-400 text-zinc-950 border-yellow-400'
                          : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Summary Column */}
        <div className="lg:col-span-5 bg-zinc-50 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
              <span className="text-sm font-medium text-zinc-600">
                Calculated Surface Area
              </span>
              <span className="font-display text-lg font-bold text-zinc-900 tabular-nums">
                {totalSqFt.toLocaleString()} sq. ft.
              </span>
            </div>

            <div>
              <p className="text-xs font-semibold text-zinc-500 mb-1">
                Estimated Project Range
              </p>
              {estimate.lineItems.length > 0 && totalSqFt > 0 ? (
                <p className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight tabular-nums">
                  {formatCurrency(estimate.totalMin)} –{' '}
                  {formatCurrency(estimate.totalMax)}
                </p>
              ) : (
                <p className="font-display text-xl font-bold text-zinc-500">
                  Select at least one service &amp; lot size
                </p>
              )}
            </div>

            {estimate.lineItems.length > 0 && totalSqFt > 0 && (
              <div className="bg-white border border-zinc-200 rounded-md divide-y divide-zinc-200">
                {estimate.lineItems.map((item) => (
                  <div
                    key={item.label}
                    className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-zinc-700 font-medium">
                      {item.label}
                    </span>
                    <span className="font-semibold text-zinc-900 tabular-nums whitespace-nowrap">
                      {formatCurrency(item.min)} – {formatCurrency(item.max)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs text-zinc-500 leading-relaxed">
              This interactive estimator provides a preliminary planning range
              based on the dimensions and services entered. Final project pricing
              is confirmed following an on-site pavement inspection by Burke
              Striping and Maintenance, LLC.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRequestFormalQuote}
            disabled={estimate.lineItems.length === 0 || totalSqFt === 0}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <span>Send Estimate Details for Formal Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
