import React, { useEffect, useState } from 'react';
import { CloudRain, Droplets, Sun, Thermometer, Wind } from 'lucide-react';
import type { DistrictOption } from '../data/krishiData.ts';
import type { TranslationCopy } from '../data/translations.ts';
import type { WeatherResponse } from '../types.ts';

interface WeatherWidgetProps {
  district: DistrictOption;
  copy: TranslationCopy;
}

function formatShortDay(isoDate: string): string {
  try {
    const dt = new Date(isoDate);
    return dt.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' });
  } catch {
    return isoDate;
  }
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ district, copy }) => {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(
      `/api/weather?lat=${encodeURIComponent(district.lat)}&lon=${encodeURIComponent(
        district.lon
      )}&district=${encodeURIComponent(`${district.name}, ${district.state}`)}`
    )
      .then(async (res) => {
        const data = (await res.json()) as WeatherResponse & { error?: string };
        if (!res.ok) {
          throw new Error(data.error || 'Weather lookup failed.');
        }
        if (!cancelled) {
          setWeather(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load weather.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [district]);

  return (
    <section aria-label={copy.weatherHeading}>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{copy.weatherHeading}</h2>
            <p className="text-xs text-slate-500">
              {district.name}, {district.state} · Open-Meteo Live Station
            </p>
          </div>
          {weather && (
            <div
              className={`inline-flex items-center gap-2 self-start rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                weather.sprayAdvisory.status === 'favorable'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : weather.sprayAdvisory.status === 'caution'
                    ? 'border-amber-200 bg-amber-50 text-amber-900'
                    : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <span>
                {copy.weatherSprayTitle}:{' '}
                {weather.sprayAdvisory.status === 'favorable'
                  ? 'Favorable'
                  : weather.sprayAdvisory.status === 'caution'
                    ? 'Use Caution'
                    : 'Delay Spraying'}
              </span>
            </div>
          )}
        </div>

        {loading && (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
            <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
            <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
            <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
          </div>
        )}

        {!loading && error && (
          <p className="mt-3 text-sm text-slate-600">{error}</p>
        )}

        {!loading && !error && weather && (
          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-3 gap-4 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Thermometer className="h-3.5 w-3.5" />
                  <span>{copy.weatherTemp}</span>
                </div>
                <p className="mt-1.5 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  {weather.current.temperatureC}°C
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Droplets className="h-3.5 w-3.5" />
                  <span>{copy.weatherHumidity}</span>
                </div>
                <p className="mt-1.5 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  {weather.current.humidityPercent}%
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Wind className="h-3.5 w-3.5" />
                  <span>{copy.weatherWind}</span>
                </div>
                <p className="mt-1.5 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  {weather.current.windSpeedKmh} km/h
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-7 lg:flex-row lg:items-center">
              <p className="max-w-md text-sm leading-relaxed text-slate-700">
                {weather.sprayAdvisory.reason}
              </p>
              <div className="grid grid-cols-4 gap-2 shrink-0">
                {weather.daily.map((day) => (
                  <div
                    key={day.date}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-center"
                  >
                    <p className="text-[11px] font-medium text-slate-600">{formatShortDay(day.date)}</p>
                    <div className="my-1 flex justify-center text-slate-700">
                      {day.precipitationProbability >= 45 ? (
                        <CloudRain className="h-4 w-4 text-sky-600" />
                      ) : (
                        <Sun className="h-4 w-4 text-amber-600" />
                      )}
                    </div>
                    <p className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {day.tempMax}°/{day.tempMin}°
                    </p>
                    <p className="font-mono text-[10px] text-slate-500 tabular-nums">
                      {day.precipitationProbability}% rain
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
