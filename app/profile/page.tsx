import type { Metadata } from 'next';
import { HistoryPanel } from '@/components/profile/history-panel';
import { ProfileCard } from '@/components/profile/profile-card';
import { Container } from '@/components/ui/container';
import { SectionHeader } from '@/components/ui/section-header';
import { sampleUser } from '@/lib/data/seed';

export const metadata: Metadata = {
  title: 'Profile',
};

export default function ProfilePage() {
  return (
    <Container className="space-y-10 py-8 sm:py-12">
      <SectionHeader
        as="h1"
        eyebrow="Profile"
        title="Your search record"
        description="Review your history, manage what LUCID remembers, and adjust how results look in Settings."
      />
      <div className="grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProfileCard profile={sampleUser} />
        </div>
        <HistoryPanel />
      </div>
    </Container>
  );
}
