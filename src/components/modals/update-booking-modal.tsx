import { Booking } from '@/types/bookingTypes';
import {
  Button,
  CloseButton,
  Dialog,
  Field,
  Input,
  Portal,
  Text,
} from '@chakra-ui/react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

type FormValues = {
  date: string;
  startTime: string;
  endTime: string;
};

export const UpdateBookingModal = ({
  isOpen,
  onClose,
  onUpdate,
  booking,
}: {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (item: Partial<Booking>) => void;
  booking?: Booking;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    getValues,
  } = useForm<FormValues>({
    defaultValues: {
      ...booking,
    },
  });

  useEffect(() => {
    if (booking) {
      setValue('date', booking.date);
      setValue('startTime', booking.startTime);
      setValue('endTime', booking.endTime);
    }
  }, [booking, setValue]);

  const onSubmit = (data: FormValues) => {
    console.log('SUBMITTING');
    const newBooking: Partial<Booking> = {
      ...data,
      id: booking?.id ?? '',
    };
    onUpdate(newBooking);
    onClose();
  };

  const toMinutes = (t: string) => {
    const [hh, mm] = t.split(':').map(Number);
    return hh * 60 + mm;
  };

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
                        if (!start) return 'Start time is required';
                        if (!value) return 'End time is required';
                        const diff = toMinutes(value) - toMinutes(start);
                        return (
                          diff >= 60 ||
                          'End time must be at least 1 hour after start time'
                        );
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
