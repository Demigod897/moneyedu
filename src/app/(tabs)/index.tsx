import { useRouter } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ClipGrid } from '@/components/ClipGrid';
import { CommunityImpactBanner } from '@/components/CommunityImpactBanner';
import { EmptyState } from '@/components/EmptyState';
import { FeaturedClip } from '@/components/FeaturedClip';
import { SectionHeading } from '@/components/SectionHeading';
import { TopAppBar } from '@/components/TopAppBar';
import { CLIPS, FEATURED_CLIP_ID, getClip } from '@/data/clips';
import { useAuth } from '@/lib/auth';

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/** First-name greeting when we have one, otherwise just the time-of-day greeting. */
function useGreeting(): string {
  const { session } = useAuth();
  const fullName = session?.user.user_metadata?.full_name;
  const firstName = typeof fullName === 'string' ? fullName.split(' ')[0] : undefined;
  return firstName ? `${greeting()}, ${firstName}` : greeting();
}

export default function HomeScreen() {
  const router = useRouter();
  const title = useGreeting();

  const featured = getClip(FEATURED_CLIP_ID);
  const exploreClips = CLIPS.filter((clip) => clip.id !== FEATURED_CLIP_ID).slice(0, 4);

  const openClip = (id: string) => router.push({ pathname: '/clip/[id]', params: { id } });

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={['top']} className="bg-surface">
        <TopAppBar onAvatarPress={() => router.push('/profile')} />
      </SafeAreaView>

      <ScrollView
        contentContainerClassName="px-screen pb-section pt-section"
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View className="mb-section">
          <Text className="font-inter-bold text-heading text-text-primary">{title}</Text>
          <Text className="mt-1 font-inter text-body text-text-secondary">
            Ready to learn and give today?
          </Text>
        </View>

        {/* Featured clip */}
        {featured ? (
          <View className="mb-section">
            <FeaturedClip clip={featured} onPress={() => openClip(featured.id)} />
          </View>
        ) : null}

        {/* Community impact */}
        <View className="mb-section">
          <CommunityImpactBanner />
        </View>

        {/* Continue learning — empty for new users */}
        <View className="mb-section">
          <SectionHeading title="Continue Learning" />
          <EmptyState
            icon="history"
            message="You haven't watched any clips yet. Start your first one to help unlock a donation!"
          />
        </View>

        {/* Explore more */}
        <View>
          <SectionHeading
            title="Explore More"
            actionLabel="View all"
            onActionPress={() => router.push('/explore')}
          />
          <ClipGrid clips={exploreClips} onPressClip={openClip} />
        </View>
      </ScrollView>
    </View>
  );
}
