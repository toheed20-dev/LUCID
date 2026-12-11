import type { Metadata } from 'next';
import { WorkspaceView } from '@/components/workspace/workspace-view';
import { Container } from '@/components/ui/container';
import { SectionHeader } from '@/components/ui/section-header';

export const metadata: Metadata = {
  title: 'Research workspace',
};

export default function WorkspacePage() {
  return (
    <Container className="space-y-10 py-8 sm:py-12">
      <SectionHeader
        as="h1"
        eyebrow="Research"
        title="Your research workspace"
        description="Saved sources, images, news, and answers. Bookmark what matters, group it into collections, and add notes."
      />
      <WorkspaceView />
    </Container>
  );
}
