import { useState } from "react";
import { formatDate } from "./formatDate";

type Timings = {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
};

type ApiResponse = {
  code: number;
  data: {
    timings: Timings;
  };
};

const PRAYERS: (keyof Timings)[] = [
  "Fajr",
  "Sunrise",
  "Dhuhr",
  "Asr",
  "Maghrib",
  "Isha",
];

const LABELS: Record<keyof Timings, string> = {
  Fajr: "الفجر",
  Sunrise: "الشروق",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء",
};


function App() {
  const [city, setCity] = useState("Cairo");
  const [country, setCountry] = useState("Egypt");
  const [timings, setTimings] = useState<Timings | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  async function loadPrayerTimes() {
    setLoading(true);
    setError("");
    try {
      const date = formatDate(new Date());
      const res = await fetch(
        `https://api.aladhan.com/v1/timingsByCity/${date}?city=${encodeURIComponent(
    city
  )}&country=${encodeURIComponent(country)}&method=5`
);
      if (!res.ok) throw new Error("Request failed");
      const json: ApiResponse = await res.json();
      setTimings(json.data.timings);
    } catch {
      setError("مش قادر أجيب المواقيت، جرب تاني.");
      setTimings(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>مواقيت الصلاة</h1>

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="المدينة"
      />
      <input value={country}
      onChange={(e)=>
        setCountry(e.target.value)
      } 
      placeholder="البلد"/>
      <button onClick={loadPrayerTimes} disabled={loading}>
        {loading ? "بيحمّل..." : "هات المواقيت"}
      </button>

      {error && <p>{error}</p>}

      {timings && (
        <ul>
          {PRAYERS.map((name) => (
            <li key={name}>
              <span>{LABELS[name]}</span>
              <span>{timings[name].split(" ")[0]}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;