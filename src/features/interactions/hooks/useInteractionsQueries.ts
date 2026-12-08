// third party
import { useQuery } from '@tanstack/react-query';

// project imports
import { getInteractionsLocal } from '../api/interactionsLocal';
import { useIsDemo } from '@/hooks/useIsDemo';
import { getInteractionsGQL } from '../api/interactionsGQL';

export type InteractionsFilter = {
  /** Only interactions that involve at least one of these contacts. */
  contactIds?: (string | undefined)[];
};

export const useInteractions = (filter?: InteractionsFilter) => {
  const isDemo = useIsDemo();
  const fn = isDemo ? getInteractionsLocal : getInteractionsGQL;
  const contactIds = filter?.contactIds;
  return useQuery({
    queryKey: ['interactions'],
    queryFn: () => fn(),
    select: (data) => {
      const interactions = data.Interactions?.docs?.filter((i) => !!i) || [];
      if (!contactIds) return interactions;
      const ids = new Set(contactIds.filter((id) => !!id));
      return interactions.filter((interaction) => interaction.contacts?.some((c) => ids.has(c.id)));
    }
  });
};
