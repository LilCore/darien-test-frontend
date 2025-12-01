export type WorkspaceType = 'meeting_room' | 'shared_workspace';

export type Workspace = {
  id?: string;
  buildingId: string;
  name: string;
  description: string;
  reference: string;
  capacity: number;
  // schedule: string;//////////////////////////////////////////////
  type: WorkspaceType;
};

export const WORKSPACE_TYPE_LABELS = {
  meeting_room: 'Meeting Room',
  shared_workspace: 'Shared Workspace',
};
