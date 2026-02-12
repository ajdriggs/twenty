import { useFindManyRecords } from '@/object-record/hooks/useFindManyRecords';

export type ActivityFeedItem = {
  id: string;
  title: string;
  body: string;
  status: string;
  createdAt: string;
  activityType: string;
  type: 'task' | 'note';
};

export const useActivityFeed = (limit = 50) => {
  const { records: tasks, loading: tasksLoading } = useFindManyRecords({
    objectNameSingular: 'task',
    recordGqlFields: {
      id: true,
      title: true,
      body: true,
      status: true,
      createdAt: true,
      activityType: true,
    },
    orderBy: [{ createdAt: 'DescNullsLast' }],
    limit,
  });

  const { records: notes, loading: notesLoading } = useFindManyRecords({
    objectNameSingular: 'note',
    recordGqlFields: {
      id: true,
      title: true,
      body: true,
      createdAt: true,
    },
    orderBy: [{ createdAt: 'DescNullsLast' }],
    limit,
  });

  const feed: ActivityFeedItem[] = [
    ...tasks.map((t: any) => ({
      id: t.id,
      title: t.title ?? 'Untitled Task',
      body: t.body ?? '',
      status: t.status ?? '',
      createdAt: t.createdAt,
      activityType: t.activityType ?? 'Task',
      type: 'task' as const,
    })),
    ...notes.map((n: any) => ({
      id: n.id,
      title: n.title ?? 'Untitled Note',
      body: n.body ?? '',
      status: '',
      createdAt: n.createdAt,
      activityType: 'Note',
      type: 'note' as const,
    })),
  ]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, limit);

  return {
    feed,
    loading: tasksLoading || notesLoading,
  };
};
