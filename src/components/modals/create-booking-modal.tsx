import { Booking } from '@/types/bookingTypes';
import { Workspace } from '@/types/workspaceTypes';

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

type FormValues = {
  workspaceId: string;
  date: string;
  startTime: string;
  endTime: string;
};

const DEFAULT_DATA: FormValues = {
  workspaceId: '',
  date: '',
  startTime: '',
  endTime: '',
};

export const CreateBookingModal = ({
  isOpen,
  onClose,
  onCreate,
  workspaces,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (item: Partial<Booking>) => void;
  workspaces: Workspace[];
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    getValues,
  } = useForm<FormValues>({
    defaultValues: DEFAULT_DATA,
  });

  const toMinutes = (t?: string) => {
    if (!t) return NaN;
    const [h, m] = t.split(':').map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return NaN;
    return h * 60 + m;
  };

  const onSubmit = (data: FormValues) => {
    console.log('SUBMITTING');
    const newBooking: Partial<Booking> = {
      ...data,
    };
    onCreate(newBooking);
    onModalClose();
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
                Create Booking
              </Dialog.Title>
            </Dialog.Header>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Dialog.Body display="grid" gap={4}>
                <Field.Root>
                  <Field.Label>Workspace</Field.Label>
                  <select
                    {...register('workspaceId', {
                      required: 'Workspace is required',
                    })}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: 6,
                      border: '1px solid var(--chakra-colors-gray-200)',
                      background: 'transparent',
                    }}
                  >
                    <option value="">Select a workspace</option>
                    {workspaces.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                  {errors.workspaceId && (
                    <Text color="red.500" fontSize="sm">
                      {errors.workspaceId.message}
                    </Text>
                  )}
                </Field.Root>

                <Field.Root>
                  <Field.Label>Date</Field.Label>
                  <Input
                    type="date"
                    {...register('date', { required: 'Date is required' })}
                    aria-invalid={errors.date ? 'true' : 'false'}
                  />
                  {errors.date && (
                    <Text color="red.500" fontSize="sm">
                      {errors.date.message}
                    </Text>
                  )}
                </Field.Root>

                <Field.Root>
                  <Field.Label>Start time</Field.Label>
                  <Input
                    type="time"
                    {...register('startTime', {
                      required: 'Start time is required',
                    })}
                    aria-invalid={errors.startTime ? 'true' : 'false'}
                  />
                  {errors.startTime && (
                    <Text color="red.500" fontSize="sm">
                      {errors.startTime.message}
                    </Text>
                  )}
                </Field.Root>

                <Field.Root>
                  <Field.Label>End time</Field.Label>
                  <Input
                    type="time"
                    {...register('endTime', {
                      required: 'End time is required',
                      validate: (value) => {
                        const start = getValues('startTime');
                        const startMin = toMinutes(start);
                        const endMin = toMinutes(value);
                        if (Number.isNaN(startMin))
                          return 'Start time is required';
                        if (Number.isNaN(endMin)) return 'End time is invalid';
                        if (endMin - startMin < 60)
                          return 'End time must be at least 1 hour after start time';
                        return true;
                      },
                    })}
                    aria-invalid={errors.endTime ? 'true' : 'false'}
                  />
                  {errors.endTime && (
                    <Text color="red.500" fontSize="sm">
                      {errors.endTime.message}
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
                  Book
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
