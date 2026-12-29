import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OnboardingForm from "@/components/OnboardingForm";
import { getQuestionnaire, questionnaires } from "@/lib/onboarding";

type Props = { params: Promise<{ client: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  questionnaires.map(({ slug }) => ({ client: slug }));

/** Shared by link only: kept out of search results, the sitemap and the menus. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const q = getQuestionnaire((await params).client);
  return {
    title: q ? `${q.client} onboarding` : undefined,
    description: "Client onboarding questionnaire.",
    robots: { index: false, follow: false },
  };
}

export default async function OnboardingPage({ params }: Props) {
  const q = getQuestionnaire((await params).client);
  if (!q) notFound();
  return (
    <main className="overflow-x-clip bg-sand text-ink">
      <OnboardingForm questionnaire={q} />
    </main>
  );
}
