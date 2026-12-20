import React, { useState, useEffect, useRef } from 'react';
import { MapPin, RefreshCw, Bell, BellOff } from 'lucide-react';
import { calculateFallbackPrayerTimes, PrayerTimings } from '../utils/prayerTimesCalculator';
import AzanOverlayModal from './AzanOverlayModal';
import { stopAllAppMedia } from '../utils/audioStopper';

interface StripPrayer {
    key: 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha' | 'Jummah';
    label: string;
}

const SIX_PRAYERS: StripPrayer[] = [
    { key: 'Fajr', label: 'Fajr' },
    { key: 'Dhuhr', label: 'Dhuhr' },
    { key: 'Asr', label: 'Asr' },
    { key: 'Maghrib', label: 'Maghrib' },
    { key: 'Isha', label: 'Isha' },
    { key: 'Jummah', label: 'Jummah' },
];

export const PrayerTimesWidget: React.FC = () => {
    const [timings, setTimings] = useState<PrayerTimings | null>(null);
    const [locationLabel, setLocationLabel] = useState<string>('Makkah');
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [activePrayer, setActivePrayer] = useState<string>('Dhuhr');
    const [isAzanModalOpen, setIsAzanModalOpen] = useState<boolean>(false);
    const [azanPrayerName, setAzanPrayerName] = useState<string>('Dhuhr');
    const [azanAlertsEnabled, setAzanAlertsEnabled] = useState<boolean>(() => {
        try {
            const saved = localStorage.getItem('azan_alerts_enabled');
            return saved !== null ? saved === 'true' : true;
        } catch {
            return true;
        }
    });
    const lastTriggeredRef = useRef<string>('');

    const loadTimes = async (lat: number, lng: number, label?: string) => {
        setIsLoading(true);
        try {
            const ts = Math.floor(Date.now() / 1000);
            const res = await fetch(`https://api.aladhan.com/v1/timings/${ts}?latitude=${lat}&longitude=${lng}&method=2`);
            if (res.ok) {
                const json = await res.json();
                const t = json?.data?.timings;
                if (t) {
                    setTimings({
                        Fajr: t.Fajr.split(' ')[0],
                        Sunrise: t.Sunrise.split(' ')[0],
                        Dhuhr: t.Dhuhr.split(' ')[0],
                        Asr: t.Asr.split(' ')[0],
                        Maghrib: t.Maghrib.split(' ')[0],
                        Isha: t.Isha.split(' ')[0],
                    });
                    if (label) setLocationLabel(label);
                    else if (json?.data?.meta?.timezone) {
                        setLocationLabel(json.data.meta.timezone.replace(/_/g, ' ').split('/').pop() || 'Local');
                    }
                    setIsLoading(false);
                    return;
                }
            }
        } catch {}
        setTimings(calculateFallbackPrayerTimes(lat, lng, new Date()));
        setLocationLabel(label || 'Local');
        setIsLoading(false);
    };

    const requestLocation = () => {
        if (!navigator.geolocation) {
            loadTimes(21.4225, 39.8262, 'Makkah');
            return;
        }
        setIsLoading(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude: lat, longitude: lng } = pos.coords;
                try {
                    localStorage.setItem('user_prayer_lat', lat.toString());
                    localStorage.setItem('user_prayer_lng', lng.toString());
                } catch {}
                fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
                    .then(r => r.json())
                    .then(d => {
                        const city = d?.address?.city || d?.address?.town || d?.address?.county || 'Local';
                        loadTimes(lat, lng, city);
                    })
                    .catch(() => loadTimes(lat, lng));
            },
            () => {
                const savedLat = localStorage.getItem('user_prayer_lat');
                const savedLng = localStorage.getItem('user_prayer_lng');
                if (savedLat && savedLng) {
                    loadTimes(parseFloat(savedLat), parseFloat(savedLng), 'Saved Area');
                } else {
                    loadTimes(21.4225, 39.8262, 'Makkah');
                }
            },
            { timeout: 6000, enableHighAccuracy: false }
        );
    };

    useEffect(() => {
        requestLocation();
    }, []);

    const format12h = (timeStr?: string) => {
        if (!timeStr) return '--:--';
        const [hS, mS] = timeStr.split(':');
        let h = parseInt(hS, 10);
        const m = mS || '00';
        const ap = h >= 12 ? 'PM' : 'AM';
        h = h % 12 || 12;
        return `${h}:${m} ${ap}`;
    };

    useEffect(() => {
        const tick = () => {
            if (!timings) return;
            const now = new Date();
            const hm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            const isFriday = now.getDay() === 5;

            if (hm >= timings.Isha || hm < timings.Fajr) setActivePrayer('Isha');
            else if (hm >= timings.Maghrib) setActivePrayer('Maghrib');
            else if (hm >= timings.Asr) setActivePrayer('Asr');
            else if (hm >= timings.Dhuhr) setActivePrayer(isFriday ? 'Jummah' : 'Dhuhr');
            else setActivePrayer('Fajr');

            if (azanAlertsEnabled) {
                const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
                (['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as (keyof PrayerTimings)[]).forEach(p => {
                    if (timings[p] === hm) {
                        const key = `${todayKey}_${p}_${hm}`;
                        if (lastTriggeredRef.current !== key) {
                            lastTriggeredRef.current = key;
                            stopAllAppMedia();
                            setAzanPrayerName(p);
                            setIsAzanModalOpen(true);
                        }
                    }
                });
            }
        };
        tick();
        const id = setInterval(tick, 15000);
        return () => clearInterval(id);
    }, [timings, azanAlertsEnabled]);

    const getTimeFor = (key: StripPrayer['key']) => {
        if (!timings) return undefined;
        return key === 'Jummah' ? timings.Dhuhr : timings[key];
    };

    return (
        <section className="w-full">
            <AzanOverlayModal
                isOpen={isAzanModalOpen}
                prayerName={azanPrayerName}
                onClose={() => setIsAzanModalOpen(false)}
            />
            <div className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-black text-slate-800">
                        <span>Today&apos;s Salah Times</span>
                        <span className="text-slate-300">•</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                            <MapPin size={13} /> {locationLabel}
                        </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-bold">
                        <button
                            type="button"
                            onClick={requestLocation}
                            className="inline-flex items-center gap-1 text-sky-700 hover:underline cursor-pointer"
                        >
                            <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} /> GPS
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                const next = !azanAlertsEnabled;
                                setAzanAlertsEnabled(next);
                                try { localStorage.setItem('azan_alerts_enabled', String(next)); } catch {}
                            }}
                            className={`inline-flex items-center gap-1 cursor-pointer ${azanAlertsEnabled ? 'text-emerald-700' : 'text-slate-400'}`}
                        >
                            {azanAlertsEnabled ? <Bell size={13} /> : <BellOff size={13} />}
                            <span>{azanAlertsEnabled ? 'Azan On' : 'Muted'}</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {SIX_PRAYERS.map(p => {
                        const active = activePrayer === p.key;
                        return (
                            <div
                                key={p.key}
                                className={`rounded-2xl py-2.5 px-2 text-center border-2 transition-all ${
                                    active
                                        ? 'bg-emerald-600 text-white border-emerald-400 shadow-sm'
                                        : 'bg-sky-50/70 text-slate-800 border-sky-100'
                                }`}
                            >
                                <p className={`text-[11px] font-black uppercase ${active ? 'text-emerald-100' : 'text-slate-500'}`}>
                                    {p.label}
                                </p>
                                <p className="text-xs sm:text-sm font-black tabular-nums mt-0.5">
                                    {isLoading ? '—' : format12h(getTimeFor(p.key))}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default PrayerTimesWidget;
