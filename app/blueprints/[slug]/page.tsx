import { blueprints } from '../../../lib/blueprints';
import { BlueprintPageClient } from '../_components/blueprint-page-client';
import { blueprintMetadata, blueprintPageData } from '../_lib/page-data';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blueprints.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  return blueprintMetadata((await params).slug);
}

export default async function Page({ params }: PageProps) {
  return <BlueprintPageClient {...await blueprintPageData((await params).slug)} />;
}
