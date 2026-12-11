import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Monogram } from '@/components/ui/monogram';
import type { UserProfile } from '@/lib/types';

export function ProfileCard({ profile }: { profile: UserProfile }) {
  return (
    <section aria-labelledby="profile-title" className="space-y-6 rounded-3xl border border-border bg-surface/60 p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <Monogram label={profile.name} size="lg" />
        <div className="min-w-0">
          <h2 id="profile-title" className="font-display text-3xl">
            {profile.name}
          </h2>
          <p className="text-muted-foreground">{profile.handle}</p>
        </div>
      </div>

      <p className="text-base leading-relaxed text-pretty text-muted-foreground">{profile.bio}</p>

      <dl className="grid grid-cols-2 gap-4 text-base">
        <div className="space-y-1">
          <dt className="text-sm text-muted-foreground">Role</dt>
          <dd>{profile.role}</dd>
        </div>
        <div className="space-y-1">
          <dt className="text-sm text-muted-foreground">Location</dt>
          <dd>{profile.location}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-2">
        <Link href="/settings" className={buttonVariants({ variant: 'outline' })}>
          Preferences
        </Link>
        <Link href="/workspace" className={buttonVariants({ variant: 'ghost' })}>
          Research workspace
        </Link>
      </div>
    </section>
  );
}
