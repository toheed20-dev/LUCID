import type { Metadata } from 'next';
import { ExploreView } from '@/components/explore/explore-view';
import { Container } from '@/components/ui/container';
import { SectionHeader } from '@/components/ui/section-header';
import { getParam, type SearchParamsInput } from '@/lib/search/query';
import { getExploreTopic, getRelatedTopics, getTopicSources, listExploreTopics } from '@/lib/search/service';

export const metadata: Metadata = {
  title: 'Explore',
};

export default async function ExplorePage({ searchParams }: { searchParams: SearchParamsInput }) {
  const params = await searchParams;
  const topics = await listExploreTopics();
  const topic = (await getExploreTopic(getParam(params, 'topic'))) ?? topics[0];
  const [related, sources] = await Promise.all([getRelatedTopics(topic), getTopicSources(topic)]);

  return (
    <Container className="space-y-12 py-8 sm:py-12">
      <SectionHeader
        as="h1"
        eyebrow="Explore"
        title="Follow an idea to its edges"
        description="Select a node to pivot the map. Each pivot leaves a trail, so you can retrace your path."
      />
      <ExploreView topics={topics} topic={topic} related={related} sources={sources} />
    </Container>
  );
}
