"use client";
import { useState } from "react";

const INITIAL_STATE = {
  theme: "light",
  language: "English",
  accent: "#6C63FF",
  reduceMotion: true,
  autoPlay: true,
  highQuality: false,
};

const ACCENTS = ["#FF6B6B", "#FFD93D", "#6BCB77", "#6C63FF", "#F065C5"];
const THEMES = ["auto", "light", "dark"];

export default function SettingsPage() {
  const [settings, setSettings] = useState(INITIAL_STATE);

  const updateSetting = (key: keyof typeof INITIAL_STATE, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const toggleSetting = (key: keyof typeof INITIAL_STATE) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="wrapper">
      <div className="panel">
        <header>
          <h2>Appearance</h2>
          <p>Set or customize your preferences for the system</p>
        </header>

        {/* Language */}
        <div className="row">
          <div>
            <h4>Language</h4>
            <span>Select the language of the platform</span>
          </div>

          <select
            value={settings.language}
            onChange={(e) => updateSetting("language", e.target.value)}
          >
            {["English", "Spanish"].map((lang) => (
              <option key={lang}>{lang}</option>
            ))}
          </select>
        </div>

        {/* Theme */}
        <div className="column">
          <div>
            <h4>Interface theme</h4>
            <span>Customize your application appearance</span>
          </div>

          <div className="themeGrid">
            {THEMES.map((mode) => (
              <button
                key={mode}
                type="button"
                className={`themeItem ${
                  settings.theme === mode ? "active" : ""
                }`}
                onClick={() => updateSetting("theme", mode)}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Accent */}
        <div className="column">
          <div>
            <h4>Accent color</h4>
            <span>Pick your platform's main color</span>
          </div>

          <div className="palette">
            {ACCENTS.map((color) => (
              <button
                key={color}
                type="button"
                className={`circle ${
                  settings.accent === color ? "selected" : ""
                }`}
                style={{ backgroundColor: color }}
                onClick={() => updateSetting("accent", color)}
              />
            ))}
          </div>
        </div>

        {/* Toggles */}
        {[
          { key: "reduceMotion", label: "Reduce motion" },
          { key: "autoPlay", label: "Auto play" },
          { key: "highQuality", label: "High quality photo" },
        ].map(({ key, label }) => (
          <div key={key} className="toggleRow">
            <span>{label}</span>
            <input
              type="checkbox"
              checked={settings[key as keyof typeof INITIAL_STATE] as boolean}
              onChange={() => toggleSetting(key as keyof typeof INITIAL_STATE)}
            />
          </div>
        ))}

        {/* Actions */}
        <div className="actions">
          <button className="btnSecondary">Cancel</button>
          <button
            className="btnPrimary"
            style={{ backgroundColor: settings.accent }}
          >
            Save Preferences
          </button>
        </div>
      </div>

      <style jsx>{`
        .wrapper {
          min-height: 100vh;
          display: grid;
          place-items: center;
          background: #f5f6fa;
          padding: 20px;
        }

        .panel {
          width: 100%;
          max-width: 600px;
          background: #fff;
          padding: 32px;
          border-radius: 18px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.05);
        }

        header p {
          color: #777;
          margin-bottom: 25px;
        }

        .row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
          gap: 15px;
        }

        .column {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 25px;
        }

        select {
          padding: 8px 12px;
          border-radius: 8px;
          border: 1px solid #ddd;
        }

        .themeGrid {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .themeItem {
          flex: 1;
          min-width: 80px;
          padding: 14px;
          border-radius: 12px;
          border: 2px solid #eee;
          background: transparent;
          cursor: pointer;
          text-transform: capitalize;
          transition: 0.2s ease;
        }

        .themeItem.active {
          border-color: ${settings.accent};
          font-weight: 600;
        }

        .palette {
          display: flex;
          gap: 14px;
        }

        .circle {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 3px solid transparent;
          cursor: pointer;
        }

        .circle.selected {
          border-color: #000;
        }

        .toggleRow {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .actions {
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          margin-top: 20px;
          flex-wrap: wrap;
        }

        .btnSecondary {
          padding: 10px 20px;
          border-radius: 8px;
          border: 1px solid #ccc;
          background: #fff;
          cursor: pointer;
        }

        .btnPrimary {
          padding: 10px 20px;
          border-radius: 8px;
          border: none;
          color: #fff;
          cursor: pointer;
        }

        @media (max-width: 600px) {
          .panel {
            padding: 20px;
          }

          .row {
            flex-direction: column;
            align-items: flex-start;
          }

          .actions {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}