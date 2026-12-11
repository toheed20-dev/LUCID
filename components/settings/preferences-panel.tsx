'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChoiceGroup, type ChoiceOption } from '@/components/ui/choice-group';
import { Switch } from '@/components/ui/switch';
import { useLucidStore } from '@/lib/store/lucid-store';
import type { AccentName, Density, Preferences, SearchMode, ThemeName } from '@/lib/types';

function Swatches({ colors }: { colors: string[] }) {
  return (
    <span aria-hidden="true" className="flex h-12 overflow-hidden rounded-xl border border-border">
      {colors.map((color) => (
        <span key={color} className="flex-1" style={{ backgroundColor: color }} />
      ))}
    </span>
  );
}

const THEME_OPTIONS: ChoiceOption<ThemeName>[] = [
  {
    value: 'midnight',
    label: 'Midnight',
    description: 'Deep navy with a violet glow.',
    preview: <Swatches colors={['#070b1a', '#131c3d', '#8b5cf6', '#22d3ee']} />,
  },
  {
    value: 'aurora',
    label: 'Aurora',
    description: 'Near-black with stronger light.',
    preview: <Swatches colors={['#03050e', '#111a38', '#8b5cf6', '#22d3ee']} />,
  },
  {
    value: 'daylight',
    label: 'Daylight',
    description: 'Soft white for bright rooms.',
    preview: <Swatches colors={['#f5f7ff', '#ffffff', '#6d35e0', '#0a7894']} />,
  },
];

const ACCENT_OPTIONS: ChoiceOption<AccentName>[] = [
  {
    value: 'violet',
    label: 'Violet primary',
    description: 'Violet leads, cyan highlights citations.',
    preview: <Swatches colors={['#8b5cf6', '#22d3ee']} />,
  },
  {
    value: 'cyan',
    label: 'Cyan primary',
    description: 'Cyan leads, violet highlights citations.',
    preview: <Swatches colors={['#22d3ee', '#8b5cf6']} />,
  },
];

const DENSITY_OPTIONS: ChoiceOption<Density>[] = [
  { value: 'comfortable', label: 'Comfortable', description: 'Generous padding for long reading.' },
  { value: 'compact', label: 'Compact', description: 'More results on screen at once.' },
];

const MODE_OPTIONS: ChoiceOption<SearchMode>[] = [
  { value: 'web', label: 'Web', description: 'Ranked sources and filters.' },
  { value: 'ai', label: 'AI', description: 'A cited answer with follow-ups.' },
];

export function PreferencesPanel() {
  const { state, dispatch } = useLucidStore();
  const { preferences } = state;
  const [confirmingClear, setConfirmingClear] = useState(false);

  function update(patch: Partial<Preferences>) {
    dispatch({ type: 'updatePreferences', patch });
  }

  return (
    <div className="space-y-14">
      <section aria-labelledby="appearance-title" className="space-y-10">
        <h2 id="appearance-title" className="font-display text-3xl">
          Appearance
        </h2>
        <ChoiceGroup
          legend="Theme"
          name="theme"
          value={preferences.theme}
          options={THEME_OPTIONS}
          onChange={(theme) => update({ theme })}
        />
        <ChoiceGroup
          legend="Accent"
          name="accent"
          value={preferences.accent}
          options={ACCENT_OPTIONS}
          onChange={(accent) => update({ accent })}
        />
        <ChoiceGroup
          legend="Density"
          name="density"
          value={preferences.density}
          options={DENSITY_OPTIONS}
          onChange={(density) => update({ density })}
        />
      </section>

      <section aria-labelledby="search-settings-title" className="space-y-6">
        <h2 id="search-settings-title" className="font-display text-3xl">
          Search
        </h2>
        <ChoiceGroup
          legend="Default search mode"
          name="defaultMode"
          value={preferences.defaultMode}
          options={MODE_OPTIONS}
          onChange={(defaultMode) => update({ defaultMode })}
        />
        <div className="divide-y divide-border">
          <Switch
            label="Show source details"
            description="Source type, page path, and update dates on result cards."
            checked={preferences.showSourceDetails}
            onCheckedChange={(showSourceDetails) => update({ showSourceDetails })}
          />
        </div>
      </section>

      <section aria-labelledby="motion-title" className="space-y-6">
        <h2 id="motion-title" className="font-display text-3xl">
          Motion
        </h2>
        <div className="divide-y divide-border">
          <Switch
            label="Reduce motion"
            description="Turns off entrance animations and transitions. Your system setting also applies."
            checked={preferences.reduceMotion}
            onCheckedChange={(reduceMotion) => update({ reduceMotion })}
          />
        </div>
      </section>

      <section aria-labelledby="privacy-title" className="space-y-6">
        <h2 id="privacy-title" className="font-display text-3xl">
          Privacy
        </h2>
        <div className="divide-y divide-border">
          <Switch
            label="Record search history"
            description="Keep a list of your recent searches for quick return."
            checked={preferences.historyEnabled}
            onCheckedChange={(historyEnabled) => update({ historyEnabled })}
          />
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-destructive/40 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-medium">Clear personal data</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Removes history, saved sources, and collections from this session.
            </p>
          </div>
          {confirmingClear ? (
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="destructive"
                onClick={() => {
                  dispatch({ type: 'clearPersonalData' });
                  setConfirmingClear(false);
                }}
              >
                Confirm clear
              </Button>
              <Button type="button" variant="ghost" onClick={() => setConfirmingClear(false)}>
                Cancel
              </Button>
            </div>
          ) : (
            <Button type="button" variant="outline" onClick={() => setConfirmingClear(true)}>
              Clear data
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
