import { useState } from 'react'
import { Check, SlidersHorizontal, X } from 'lucide-react'
import { addonCatalog } from '../config/business'
import { fontPairs, themes } from '../config/themes'
import { pitchPresets } from '../config/presets'
import { cx } from '../lib/utils'
import { Toggle } from './ui'

const groupOrder = ['Homepage', 'Services', 'Trust & social', 'About', 'Site-wide']

export default function DemoPanel({ settings, setSettings, businessName }) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('features')
  const [collapsed, setCollapsed] = useState(false)

  const allOn = Object.values(settings.addons).every(Boolean)
  const enabledCount = Object.values(settings.addons).filter(Boolean).length

  const setAddon = (key, value) =>
    setSettings((current) => ({
      ...current,
      addons: { ...current.addons, [key]: value },
    }))

  const setAll = (value) =>
    setSettings((current) => ({
      ...current,
      addons: Object.fromEntries(Object.keys(current.addons).map((key) => [key, value])),
    }))

  const applyPreset = (preset) =>
    setSettings((current) => ({
      ...current,
      addons: preset.addons
        ? { ...current.addons, ...preset.addons }
        : Object.fromEntries(Object.keys(current.addons).map((key) => [key, true])),
    }))

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className="fixed bottom-4 left-4 z-[70] inline-flex min-h-[40px] items-center gap-2 rounded-full bg-stone-900 px-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg ring-1 ring-white/10 hover:bg-stone-800"
        aria-label="Show demo controls"
      >
        <SlidersHorizontal className="h-4 w-4 text-[var(--highlight)]" aria-hidden="true" />
        Demo
      </button>
    )
  }

  return (
    <div className="fixed left-3 top-[112px] z-[70] sm:left-4">
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="lead-config"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-stone-900 px-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg ring-1 ring-white/10 hover:bg-stone-800"
        >
          <SlidersHorizontal
            className="h-4 w-4 text-[var(--highlight)]"
            aria-hidden="true"
          />
          Demo Controls
          <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] tabular-nums">
            {enabledCount}/{addonCatalog.length}
          </span>
        </button>
        <button
          onClick={() => {
            setOpen(false)
            setCollapsed(true)
          }}
          className="grid h-8 w-8 place-items-center rounded-full bg-stone-200/80 text-stone-600 hover:bg-stone-300"
          aria-label="Hide demo controls"
          title="Hide (re-open with the Demo button)"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {open && (
        <div
          id="lead-config"
          className="mt-2 flex max-h-[calc(100vh-190px)] w-[330px] max-w-[calc(100vw-24px)] flex-col rounded-2xl bg-stone-900 text-white shadow-2xl ring-1 ring-white/10"
        >
          <div className="flex items-start justify-between gap-3 p-4 pb-3">
            <div>
              <p className="text-sm font-bold">Demo controls</p>
              <p className="max-w-[210px] truncate text-xs text-stone-400">{businessName}</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10"
              aria-label="Close demo controls"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mx-4 mb-3 grid grid-cols-3 rounded-xl bg-white/5 p-1 text-xs font-semibold">
            {[
              ['features', 'Features'],
              ['theme', 'Theme'],
              ['demo', 'Setup'],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={cx(
                  'min-h-[34px] rounded-lg transition',
                  tab === id
                    ? 'bg-white text-stone-900'
                    : 'text-stone-300 hover:text-white',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
            {tab === 'features' && (
              <>
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  Pitch presets
                </p>
                <div className="mb-4 grid grid-cols-2 gap-1.5">
                  {Object.entries(pitchPresets).map(([id, preset]) => (
                    <button
                      key={id}
                      onClick={() => applyPreset(preset)}
                      className="rounded-xl border border-white/10 bg-white/5 px-2.5 py-2 text-left hover:border-white/25 hover:bg-white/10"
                    >
                      <span className="block text-xs font-bold">{preset.label}</span>
                      <span className="block text-[10px] text-stone-400">{preset.hint}</span>
                    </button>
                  ))}
                </div>

                <div className="mb-1 flex items-center justify-between px-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                    Sections ({enabledCount}/{addonCatalog.length})
                  </p>
                  <button
                    onClick={() => setAll(!allOn)}
                    className="text-xs font-semibold text-[var(--highlight)] hover:underline"
                  >
                    {allOn ? 'All off' : 'All on'}
                  </button>
                </div>

                <div className="space-y-3">
                  {groupOrder.map((group) => {
                    const items = addonCatalog.filter((item) => item.group === group)
                    if (!items.length) return null
                    return (
                      <div key={group}>
                        <p className="px-2 pb-0.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          {group}
                        </p>
                        {items.map((item) => (
                          <div key={item.key} title={item.desc}>
                            <Toggle
                              id={`t-${item.key}`}
                              label={item.label}
                              checked={!!settings.addons[item.key]}
                              onChange={(value) => setAddon(item.key, value)}
                              dark
                            />
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              </>
            )}

            {tab === 'theme' && (
              <>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  Colour theme
                </p>
                <div className="mb-4 grid grid-cols-2 gap-2">
                  {Object.entries(themes).map(([id, theme]) => (
                    <button
                      key={id}
                      onClick={() =>
                        setSettings((current) => ({
                          ...current,
                          themeId: id,
                          fontPairId:
                            current.themeId === id
                              ? current.fontPairId
                              : theme.defaultFontPair,
                        }))
                      }
                      className={cx(
                        'relative flex items-center gap-2 rounded-xl border p-2.5 text-left transition',
                        settings.themeId === id
                          ? 'border-[var(--highlight)] bg-white/10'
                          : 'border-white/10 bg-white/5 hover:border-white/25',
                      )}
                      aria-pressed={settings.themeId === id}
                    >
                      <span className="flex shrink-0 -space-x-1">
                        <span
                          className="h-5 w-5 rounded-full ring-2 ring-stone-900"
                          style={{ background: theme.palette.primary }}
                        />
                        <span
                          className="h-5 w-5 rounded-full ring-2 ring-stone-900"
                          style={{ background: theme.palette.accent }}
                        />
                        <span
                          className="h-5 w-5 rounded-full ring-2 ring-stone-900"
                          style={{ background: theme.palette.highlight }}
                        />
                      </span>
                      <span className="text-[11px] font-semibold leading-tight">
                        {theme.label}
                        {settings.themeId === id && (
                          <Check className="ml-1 inline h-3 w-3 text-[var(--highlight)]" />
                        )}
                      </span>
                    </button>
                  ))}
                </div>

                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  Typography
                </p>
                <select
                  value={settings.fontPairId}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      fontPairId: event.target.value,
                    }))
                  }
                  className="min-h-[40px] w-full rounded-xl border border-white/10 bg-stone-800 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                >
                  {Object.entries(fontPairs).map(([id, pair]) => (
                    <option key={id} value={id}>
                      {pair.label}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-[11px] leading-relaxed text-stone-400">
                  Theme changes apply instantly to the storefront preview behind this panel.
                </p>
              </>
            )}

            {tab === 'demo' && (
              <>
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  Personalise for this lead
                </p>
                <div className="space-y-2">
                  {[
                    ['businessName', 'Business name', 'Harbourside Paws & Co.'],
                    ['suburb', 'Suburb', 'Balmain'],
                    ['phone', 'Phone', '(02) 9555 0142'],
                  ].map(([key, label, placeholder]) => (
                    <label key={key} className="block">
                      <span className="mb-1 block text-[11px] font-semibold text-stone-300">
                        {label}
                      </span>
                      <input
                        value={settings[key]}
                        onChange={(event) =>
                          setSettings((current) => ({
                            ...current,
                            [key]: event.target.value,
                          }))
                        }
                        placeholder={placeholder}
                        className="min-h-[38px] w-full rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                      />
                    </label>
                  ))}
                </div>

                <div className="mt-4 rounded-xl bg-white/5 p-2">
                  <Toggle
                    id="t-home"
                    label="Home-based (suburb only)"
                    checked={settings.isHomeBased}
                    onChange={(value) =>
                      setSettings((current) => ({ ...current, isHomeBased: value }))
                    }
                    dark
                  />
                </div>
                <p className="mt-2 px-1 text-[11px] leading-relaxed text-stone-400">
                  Home-based hides the street address, switches Visit Us to a service area and
                  updates structured data.
                </p>

                <button
                  onClick={() => {
                    if (window.confirm('Reset all demo settings to the defaults?')) {
                      setSettings(null)
                    }
                  }}
                  className="mt-4 w-full rounded-xl border border-red-400/40 bg-red-500/10 px-3 py-2 text-xs font-bold text-red-200 hover:bg-red-500/20"
                >
                  Reset all demo settings
                </button>
                <p className="mt-3 text-[10px] leading-relaxed text-stone-500">
                  Changes are saved in this browser only. Clear the fields to restore the
                  original details.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
