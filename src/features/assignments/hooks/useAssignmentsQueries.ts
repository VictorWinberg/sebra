import { useQuery } from '@tanstack/react-query';

import { useIsDemo } from '@/hooks/useIsDemo';
import { getAssignmentGQL, getAssignmentsGQL } from '../api/assignmentsGQL';
import { getAssignmentLocal, getAssignmentsLocal } from '../api/assignmentsLocal';

export type AssignmentsFilter = {
  /** Only assignments where this contact is responsible or the external contact. */
  contactId?: string;
  /** Only assignments that belong to this company. */
  companyId?: string;
};

/**
 * Pass a filter to narrow the list. A filter key that is present but undefined
 * (e.g. the entity is not loaded or not created yet) matches nothing.
 */
export const useAssignments = (filter?: AssignmentsFilter) => {
  const isDemo = useIsDemo();
  const fn = isDemo ? getAssignmentsLocal : getAssignmentsGQL;
  return useQuery({
    queryKey: ['assignments'],
    queryFn: () => fn(),
    select: (data) => {
      let assignments = data.Assignments?.docs?.filter((i) => !!i) || [];
      if (filter && 'contactId' in filter) {
        const { contactId } = filter;
        assignments = assignments.filter(
          (assignment) =>
            !!contactId &&
            (assignment.responsibleContacts?.some((c) => c.id === contactId) ||
              assignment.externalContact?.id === contactId)
        );
      }
      if (filter && 'companyId' in filter) {
        const { companyId } = filter;
        assignments = assignments.filter((assignment) => !!companyId && assignment.company?.id === companyId);
      }
      return assignments;
    }
  });
};

export const useAssignment = (assignmentId: string | undefined) => {
  const isDemo = useIsDemo();
  const fn = isDemo ? getAssignmentLocal : getAssignmentGQL;

  return useQuery({
    queryKey: ['assignment', assignmentId],
    queryFn: () => fn({ id: assignmentId! }),
    select: (data) => data.Assignment!,
    enabled: !!assignmentId
  });
};
