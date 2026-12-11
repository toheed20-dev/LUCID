import type { Metadata } from 'next';
import { PreferencesPanel } from '@/components/settings/preferences-panel';
import { Container } from '@/components/ui/container';
import { SectionHeader } from '@/components/ui/section-header';

export const metadata: Metadata = {
  title: 'Settings',
};

export default function SettingsPage() {
  return (
    <Container className="max-w-3xl space-y-12 py-8 sm:py-12">
      <SectionHeader
        as="h1"
        eyebrow="Settings"
        title="Preferences"
        description="Theme, search defaults, motion, and privacy. Changes apply immediately and stay in this session."
      />
      <PreferencesPanel />
    </Container>
  );
}
