import { error } from '@sveltejs/kit';
import { getTemplate } from '#lib/features/design-library/templates.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const template = getTemplate(params.id);
  if (!template) error(404, 'Template tidak ditemukan');
  return { template };
};
