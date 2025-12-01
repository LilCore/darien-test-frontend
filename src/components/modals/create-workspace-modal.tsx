import { Building } from '@/types/buildingTypes';
import {
  Workspace,
  WORKSPACE_TYPE_LABELS,
  WorkspaceType,
} from '@/types/workspaceTypes';
import {
  Button,
  Checkbox,
  CloseButton,
  Dialog,
  Field,
  Input,
  Portal,
  Text,
  Textarea,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';

const DEFAULT_DATA = {
  buildingId: '',
  name: '',
  description: '',
  reference: '',
  capacity: 1,
  type: 'meeting_room' as WorkspaceType,
};

type FormValues = {
  buildingId: string;
  name: string;
  description: string;
  reference: string;
  capacity: number;
  type: WorkspaceType;
};

export const CreateWorkspaceModal = ({
  isOpen,
  onClose,
  onCreate,
  buildings,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (item: Partial<Workspace>) => void;
  buildings: Building[];
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    defaultValues: DEFAULT_DATA,
  });

  const onSubmit = (data: FormValues) => {
    console.log('SUBMITTING');
    const newWorkspace: Partial<Workspace> = {
      ...data,
    };
    onCreate(newWorkspace);
    onModalClose();
    // onClose();
  };

  const onModalClose = () => {
    reset(DEFAULT_DATA);
    onClose();
  };

  return (
    <Dialog.Root
      closeOnInteractOutside={false}
      closeOnEscape={false}
      open={isOpen}
      size={{ base: 'cover', sm: 'md', md: 'md' }}
      placement="center"
      motionPreset="slide-in-bottom"
      onOpenChange={() => onModalClose()}
    >
      <Dialog.Backdrop />

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content h="auto" color="black">
            <Dialog.Header>
              <Dialog.Title fontSize={{ base: 24 }}>
                Create Workspace
              </Dialog.Title>
            </Dialog.Header>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Dialog.Body display="grid" gap={4}>
                <Field.Root>
                  <Field.Label>Building</Field.Label>
                  <select
                    {...register('buildingId', {
                      required: 'Building is required',
                    })}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: 6,
                      border: '1px solid var(--chakra-colors-gray-200)',
                      background: 'transparent',
                    }}
                  >
                    <option value="">Select a building</option>
                    {buildings.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                  {errors.buildingId && (
                    <Text color="red.500" fontSize="sm">
                      {errors.buildingId.message}
                    </Text>
                  )}
                </Field.Root>

                <Field.Root>
                  <Field.Label>Name</Field.Label>
                  <Input
                    type="text"
                    {...register('name', { required: 'Name is required' })}
                  />
                  {errors.name && (
                    <Text color="red.500" fontSize="sm">
                      {errors.name.message}
                    </Text>
                  )}
                </Field.Root>

                <Field.Root>
                  <Field.Label>Description</Field.Label>
                  <Textarea
                    size="xl"
                    minH="150px"
                    {...register('description', {
                      required: 'Description is required',
                    })}
                  />
                  {errors.description && (
                    <Text color="red.500" fontSize="sm">
                      {errors.description.message}
                    </Text>
                  )}
                </Field.Root>

                <Field.Root>
                  <Field.Label>Reference</Field.Label>
                  <Input
                    type="text"
                    {...register('reference', {
                      required: 'Reference is required',
                    })}
                  />
                  {errors.reference && (
                    <Text color="red.500" fontSize="sm">
                      {errors.reference.message}
                    </Text>
                  )}
                </Field.Root>

                <Field.Root>
                  <Field.Label>Capacity</Field.Label>
                  <Input
                    type="number"
                    step="1"
                    {...register('capacity', {
                      required: 'Capacity is required',
                      valueAsNumber: true,
                      min: { value: 1, message: 'Capacity must be at least 1' },
                    })}
                  />
                  {errors.capacity && (
                    <Text color="red.500" fontSize="sm">
                      {errors.capacity.message}
                    </Text>
                  )}
                </Field.Root>

                <Field.Root>
                  <Field.Label>Type</Field.Label>
                  <select
                    {...register('type', { required: 'Type is required' })}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: 6,
                      border: '1px solid var(--chakra-colors-gray-200)',
                      background: 'transparent',
                    }}
                  >
                    <option value="meeting_room">
                      {WORKSPACE_TYPE_LABELS.meeting_room}
                    </option>
                    <option value="shared_workspace">
                      {WORKSPACE_TYPE_LABELS.shared_workspace}{' '}
                    </option>
                  </select>
                  {errors.type && (
                    <Text color="red.500" fontSize="sm">
                      {errors.type.message}
                    </Text>
                  )}
                </Field.Root>
              </Dialog.Body>
              <Dialog.Footer px={3} gap={3}>
                <Button
                  colorScheme="blue"
                  mr={3}
                  type="submit"
                  loading={isSubmitting}
                >
                  Create
                </Button>
              </Dialog.Footer>{' '}
            </form>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="xl" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
