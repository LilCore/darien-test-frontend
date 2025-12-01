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
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

type FormValues = {
  name: string;
  description: string;
  reference: string;
  capacity: number;
  type: WorkspaceType;
};

export const UpdateWorkspaceModal = ({
  isOpen,
  onClose,
  onUpdate,
  workspace,
}: {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (item: Partial<Workspace>) => void;
  workspace?: Workspace;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<FormValues>({
    defaultValues: {
      ...workspace,
    },
  });

  useEffect(() => {
    if (workspace) {
      setValue('name', workspace.name);
      setValue('description', workspace.description);
      setValue('reference', workspace.reference);
      setValue('capacity', workspace.capacity);
      setValue('type', workspace.type);
    }
  }, [workspace, setValue]);

  const onSubmit = (data: FormValues) => {
    console.log('SUBMITTING');
    const newWorkspace: Partial<Workspace> = {
      ...data,
      id: workspace?.id ?? '',
    };
    onUpdate(newWorkspace);
    // onModalClose();
    onClose();
  };

  //   const onModalClose = () => {
  // 	reset(DEFAULT_DATA);
  // 	onClose();
  //   };

  return (
    <Dialog.Root
      closeOnInteractOutside={false}
      closeOnEscape={false}
      open={isOpen}
      size={{ base: 'cover', sm: 'md', md: 'md' }}
      placement="center"
      motionPreset="slide-in-bottom"
      onOpenChange={() => onClose()}
    >
      <Dialog.Backdrop />

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content h="auto" color="black">
            <Dialog.Header>
              <Dialog.Title fontSize={{ base: 24 }}>
                Update Workspace
              </Dialog.Title>
            </Dialog.Header>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Dialog.Body display="grid" gap={4}>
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
                  Update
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
