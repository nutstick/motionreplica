import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blueprintBySlug, blueprints } from '../../../lib/blueprints';
import { formatBlueprintCode } from '../../../lib/format-blueprint-code';

export function blueprintMetadata(slug: string): Metadata {
  const blueprint = blueprintBySlug.get(slug);
  return blueprint ? {
    title: `${blueprint.title} | Motion Blueprint`,
    description: `${blueprint.description} Explore the motion breakdown and implementation for your stack.`,
  } : { title: 'Blueprint not found | Motion Blueprint' };
}

export async function blueprintPageData(slug: string) {
  const blueprint = blueprintBySlug.get(slug);
  if (!blueprint) notFound();

  const recommendations = blueprints
    .filter(item => item.slug !== blueprint.slug)
    .map(item => ({ item, score: Number(item.category === blueprint.category) * 2 + Number(item.preview === blueprint.preview) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ item }) => ({
      slug: item.slug,
      title: item.title,
      category: item.category,
      timing: item.timing,
      preview: item.preview,
      from: item.from,
      to: item.to,
      code: { 'html-css': item.code['html-css'] },
    }));

  return { blueprint, recommendations, formattedCode: await formatBlueprintCode(blueprint.code) };
}
