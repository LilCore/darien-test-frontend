import { getBookingsByWorkspace } from '@/services/main-api-service';
import { Booking } from '@/types/bookingTypes';
import { Workspace } from '@/types/workspaceTypes';
import { dateValue, isDateNowOrLater, sortBookings } from '@/utils/functions';

import {
  Box,
  CloseButton,
  Dialog,
  Portal,
  Stack,
  Text,
  List,
} from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';

export const BookingListModal = ({
  isOpen,
  onClose,
  workspace,
}: {
  isOpen: boolean;
  onClose: () => void;
  workspace?: Workspace;
}) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['bookings', workspace?.id],
    // queryFn: async (): Promise<Booking[]> => {
    //   if (!workspace?.id) return [];
    //   return await getBookingsByWorkspace(workspace.id);
    // },

    queryFn: () => getBookingsByWorkspace(workspace?.id ?? ''),
    enabled: !!workspace?.id && isOpen,
    retry: false,
  });

  // Ensure we fetch when modal opens or workspace changes
  useEffect(() => {
    if (isOpen) refetch();
  }, [isOpen, workspace?.id, refetch]);

  // Ensure we fetch when modal opens or workspace changes
  useEffect(() => {
    // clear when modal closed
    if (!isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBookings([]);
      return;
    }

    // wait for query to settle
    if (isLoading) return;

    let bookingsArr = ((data?.data ?? []) as Booking[]).slice();

    bookingsArr = bookingsArr.filter((b) => {
      return isDateNowOrLater(b.date, b.startTime);
    });

    bookingsArr.sort((a, b) => sortBookings(a, b));
    setBookings(bookingsArr);
  }, [data, isOpen, isLoading, workspace?.id]);

  return (
    <Dialog.Root
      closeOnInteractOutside={false}
      closeOnEscape={false}
      open={isOpen}
      size={{ base: 'cover', sm: 'xs', md: 'xs' }}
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
                Active Bookings
              </Dialog.Title>
            </Dialog.Header>

            <Dialog.Body display="grid" gap={4}>
              {isLoading ? (
                <Text>Loading bookings…</Text>
              ) : isError ? (
                <Text color="red.500">
                  {(error as Error)?.message ?? 'Failed to load bookings'}
                </Text>
              ) : !Array.isArray(bookings) || bookings.length === 0 ? (
                <Text>No bookings for this workspace.</Text>
              ) : (
                <List.Root gap={2}>
                  {bookings.map((b, i) => (
                    <List.Item
                      key={b.id ?? i}
                      border="1px solid"
                      borderColor="gray.200"
                      borderRadius="8px"
                      p={3}
                      listStyleType="none"
                      //   bg="white"
                    >
                      {/* <List.Indicator asChild color="green.500">
                        <Box boxSize={4} borderRadius="50%" bg="green.500" />
                      </List.Indicator> */}
                      <Stack justify="space-between" align="center">
                        <Box>
                          <Text fontSize="sm" color="gray.600">
                            {b.date
                              ? (() => {
                                  const d = dateValue(b.date);
                                  return isNaN(d)
                                    ? b.date
                                    : new Intl.DateTimeFormat(undefined, {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric',
                                      }).format(d);
                                })()
                              : ''}{' '}
                            -{' '}
                            {(() => {
                              const fmt = (t?: string) => {
                                if (!t) return '';
                                const m = t.match(
                                  /^(\d{1,2}):(\d{2})(?::\d{2})?$/,
                                );
                                if (m) {
                                  const hh = Number(m[1]);
                                  const mm = Number(m[2]);
                                  const d = new Date();
                                  d.setHours(hh, mm, 0, 0);
                                  return new Intl.DateTimeFormat(undefined, {
                                    hour: 'numeric',
                                    minute: '2-digit',
                                  }).format(d);
                                }
                                const parsed = new Date(t);
                                return isNaN(parsed.getTime())
                                  ? t
                                  : new Intl.DateTimeFormat(undefined, {
                                      hour: 'numeric',
                                      minute: '2-digit',
                                    }).format(parsed);
                              };

                              return `${fmt(b.startTime)}${
                                b.endTime ? ' - ' + fmt(b.endTime) : ''
                              }`;
                            })()}
                          </Text>
                        </Box>
                      </Stack>
                    </List.Item>
                  ))}
                </List.Root>
              )}
            </Dialog.Body>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="xl" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
