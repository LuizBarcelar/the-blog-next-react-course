import { postRepository } from '@/repositories/post';
import { unstable_cache } from 'next/cache';
import { notFound } from 'next/navigation';

/**
 * Busca todos os posts públicos com cache
 */
export const findAllPublicPostsCached = unstable_cache(
  async () => {
    return await postRepository.findAllPublic();
  },
  ['posts'],
  {
    tags: ['posts'],
  },
);

/**
 * Busca um post público pelo slug com cache
 */
export const findPublicPostBySlugCached = unstable_cache(
  async (slug: string) => {
    const post = await postRepository
      .findBySlugPublic(slug)
      .catch((err) => {
        console.error('Erro no findBySlugPublic:', err);
        return undefined;
      });

    if (!post) {
      console.warn(`Post não encontrado para slug: ${slug}`);
      notFound();
    }

    return post;
  },
  ['post-by-slug'], // chave fixa para função cacheada
  {
    tags: ['post'],
  },
);
