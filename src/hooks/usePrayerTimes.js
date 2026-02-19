import { useState, useEffect } from 'react';

const API_PARAMS = '?city=Mecca&country=SA&method=4';
const CACHE_KEY = 'ramadan_prayer_times';

export function usePrayerTimes() {
    const [prayers, setPrayers] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPrayers = async () => {
            try {
                const cached = localStorage.getItem(CACHE_KEY);
                const todayStr = new Date().toDateString();

                if (cached) {
                    const { date, data } = JSON.parse(cached);
                    if (date === todayStr) {
                        setPrayers(data);
                        setLoading(false);
                        return;
                    }
                }

                const res = await fetch(`https://api.aladhan.com/v1/timingsByCity${API_PARAMS}`);
                const json = await res.json();

                if (json.code === 200) {
                    const times = json.data.timings;
                    setPrayers({
                        Fajr: times.Fajr,
                        Dhuhr: times.Dhuhr,
                        Asr: times.Asr,
                        Maghrib: times.Maghrib,
                        Isha: times.Isha
                    });
                    localStorage.setItem(CACHE_KEY, JSON.stringify({
                        date: todayStr,
                        data: {
                            Fajr: times.Fajr,
                            Dhuhr: times.Dhuhr,
                            Asr: times.Asr,
                            Maghrib: times.Maghrib,
                            Isha: times.Isha
                        }
                    }));
                }
            } catch (err) {
                console.error('Failed to fetch prayers', err);
            } finally {
                setLoading(false);
            }
        };

        fetchPrayers();
    }, []);

    return { prayers, loading };
}
