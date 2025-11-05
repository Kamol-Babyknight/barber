import { readFileSync, writeFileSync } from "fs";

const path = "src/widgets/hero/ui/Hero.tsx";
let content = readFileSync(path, "utf8");

const pattern = /\s{6}<div className="flex gap-2">[\s\S]*?<\/div>\r?\n\s{6}<div className="space-y-2">[\s\S]*?{locationMessage && <p className="text-xs text-slate-500">{locationMessage}<\/p>}\r?\n\s{6}<\/div>/;

const replacement = `      <div className="flex gap-2">
        {CITY_GROUPS.map((group, index) => {
          const isActive = index === activeCityIndex
          return (
            <button
              key={group.city}
              onClick={() => {
                setActiveCityIndex(index)
                setManualDistrict('')
                setPlace(group.city)
                setLocationMessage('')
              }}
              className={
                `px-3 py-1.5 rounded-full border text-sm transition ${
                  isActive
                    ? 'border-indigo-500 text-indigo-600 bg-indigo-50'
                    : 'border-slate-200 hover:border-indigo-400'
                }`
              }
            >
              {group.city}
            </button>
          )
        })}
      </div>
      {activeCity ? (
        <div className="flex flex-wrap gap-2">
          {activeCity.districts.map(district => (
            <button
              key={district}
              onClick={() => {
                setPlace(`${activeCity.city}, ${district}`)
                setLocationMessage('')
                setLocationOpen(false)
              }}
              className="px-3 py-1.5 rounded-full border border-slate-200 hover:border-indigo-500 text-sm transition"
            >
              {district}
            </button>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">{TEXT.selectCityHint}</p>
      )}
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide" htmlFor="district-input">
          {TEXT.districtsTitle}
        </label>
        <input
          id="district-input"
          value={manualDistrict}
          onChange={event => setManualDistrict(event.target.value)}
          placeholder={TEXT.districtPlaceholder}
          disabled={!activeCity}
          className={`w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
            activeCity ? '' : 'bg-slate-50 text-slate-400 cursor-not-allowed'
          }`}
        />
        <div className="flex items-center justify-between">
          <button
            type="button"
            disabled={!activeCity}
            onClick={() => {
              if (!activeCity) {
                setLocationMessage(TEXT.selectCityHint)
                return
              }
              if (manualDistrict.trim()) {
                setPlace(`${activeCity.city}, ${manualDistrict.trim()}`)
                setLocationOpen(false)
                setManualDistrict('')
                setLocationMessage('')
              }
            }}
            className={`px-3 py-1.5 rounded-full text-sm transition ${
              activeCity ? 'bg-indigo-500 text-white hover:bg-indigo-600' : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            {TEXT.apply}
          </button>
          <button
            type="button"
            onClick={detectLocation}
            className="text-sm text-indigo-600 hover:text-indigo-700"
            disabled={locLoading}
          >
            {locLoading ? TEXT.detecting : TEXT.detectAuto}
          </button>
        </div>
        {locationMessage && <p className="text-xs text-slate-500">{locationMessage}</p>}
      </div>`;

content = content.replace(pattern, replacement);
writeFileSync(path, content, "utf8");
