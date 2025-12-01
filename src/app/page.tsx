'use client';

import { BookingComponent } from '@/components/booking';
import { BookingListModal } from '@/components/modals/booking-list-modal';
import { CreateBookingModal } from '@/components/modals/create-booking-modal';
import { CreateWorkspaceModal } from '@/components/modals/create-workspace-modal';
import { UpdateBookingModal } from '@/components/modals/update-booking-modal';
import { UpdateWorkspaceModal } from '@/components/modals/update-workspace-modal';
import { Navbar } from '@/components/navbar';
import Pagination from '@/components/pagination';
import { WorkspaceComponent } from '@/components/workspace';
import {
  createBooking,
  createWorkspace,
  deleteBooking,
  deleteWorkspace,
  getAllBuildings,
  getBookingsByUser,
  getWorkspaces,
  updateBooking,
  updateWorkspace,
} from '@/services/main-api-service';
import { Booking } from '@/types/bookingTypes';
import { Building } from '@/types/buildingTypes';
import { Workspace } from '@/types/workspaceTypes';
import { isDateNowOrLater } from '@/utils/functions';
import { showSuccessToast, showErrorToast } from '@/utils/toast';
import { useUserStore } from '@/zustandstores/userStore';
import {
  Stack,
  Container,
  Tabs,
  HStack,
  Heading,
  Button,
  VStack,
  Grid,
  useDisclosure,
} from '@chakra-ui/react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { SubmitHandler } from 'react-hook-form';

// type TabType = 'workspaces' | 'bookings';
const ITEMS_PER_PAGE = 2;

export default function Home() {
  const user = useUserStore((state) => state.user);
  //   const [selectedTab, setSelectedTab] = useState<TabType>('workspaces');

  const [totalItems, setTotalItems] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  //   const [totalPage, setTotalPage] = useState<number>(0);

  const [buildings, setBuildings] = useState<Building[]>([]);
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState<
    Workspace | undefined
  >(undefined);
  const [userBookings, setUserBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | undefined>(
    undefined,
  );

  const {
    open: isCreateWorkspaceModalOpen,
    onClose: onCreateWorkspaceModalClose,
    onOpen: onCreateWorkspaceModalOpen,
  } = useDisclosure();

  const {
    open: isUpdateWorkspaceModalOpen,
    onClose: onUpdateWorkspaceModalClose,
    onOpen: onUpdateWorkspaceModalOpen,
  } = useDisclosure();

  const {
    open: isCreateBookingModalOpen,
    onClose: onCreateBookingModalClose,
    onOpen: onCreateBookingModalOpen,
  } = useDisclosure();

  const {
    open: isUpdateBookingModalOpen,
    onClose: onUpdateBookingModalClose,
    onOpen: onUpdateBookingModalOpen,
  } = useDisclosure();

  const {
    open: isBookingListModalOpen,
    onClose: onBookingListModalClose,
    onOpen: onBookingListModalOpen,
  } = useDisclosure();

  const {
    data: buildingsData,
    isLoading: isBuildingsLoading,
    isFetched: isBuildingsFetched,
  } = useQuery({
    queryKey: ['buildings'],
    queryFn: () => getAllBuildings(),
  });

  const {
    data: workspacesData,
    isLoading: isWorkspacesLoading,
    isFetched: isWorkspacesFetched,
  } = useQuery({
    queryKey: ['workspaces', user?.id],
    queryFn: () => getWorkspaces(),
    enabled: !!user,
  });

  const {
    data: userBookingsData,
    isLoading: isUserBookingsLoading,
    isFetched: isUserBookingsFetched,
    refetch: refetchUserBookings,
  } = useQuery({
    queryKey: ['bookings', user?.id],
    queryFn: () =>
      getBookingsByUser(user?.id ?? '', pageNumber, ITEMS_PER_PAGE),
    enabled: !!user,
  });

  const {
    mutate: createWorkspaceMutation,
    isPending: isCreateWorkspacePending,
  } = useMutation({
    mutationFn: (workspace: Partial<Workspace>) => createWorkspace(workspace),
  });

  const {
    mutate: updateWorkspaceMutation,
    isPending: isUpdateWorkspacePending,
  } = useMutation({
    mutationFn: (workspace: Partial<Workspace>) => updateWorkspace(workspace),
  });

  const {
    mutate: deleteWorkspaceMutation,
    isPending: isDeleteWorkspacePending,
  } = useMutation({
    mutationFn: (id: string) => deleteWorkspace(id),
  });

  const { mutate: createBookingMutation, isPending: isCreateBookingPending } =
    useMutation({
      mutationFn: (booking: Partial<Booking>) => createBooking(booking),
    });

  const { mutate: updateBookingMutation, isPending: isUpdateBookingPending } =
    useMutation({
      mutationFn: (booking: Partial<Booking>) => updateBooking(booking),
    });

  const { mutate: deleteBookingMutation, isPending: isDeleteBookingPending } =
    useMutation({
      mutationFn: (id: string) => deleteBooking(id),
    });

  // Update buildings state when data is fetched
  useEffect(() => {
    if (buildingsData && buildingsData.success && isBuildingsFetched) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBuildings(buildingsData.data as Building[]);
    }
  }, [buildingsData, isBuildingsFetched]);

  // Update workspaces state when data is fetched
  useEffect(() => {
    if (workspacesData && workspacesData.success && isWorkspacesFetched) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setWorkspaces(workspacesData.data as Workspace[]);
    }
  }, [workspacesData, isWorkspacesFetched]);

  // Update user bookings state when data is fetched
  useEffect(() => {
    if (userBookingsData && userBookingsData.success && isUserBookingsFetched) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUserBookings(userBookingsData.data.bookings as Booking[]);

      const pagination = userBookingsData.data.pagination;
      setTotalItems(pagination.totalItems);
      setPageNumber(pagination.pageNumber);
      //   setTotalPage(pagination.totalPage);
    }
  }, [userBookingsData, isUserBookingsFetched]);

  useEffect(() => {
    refetchUserBookings();
  }, [pageNumber, refetchUserBookings]);

  const isLoading = useMemo(
    () =>
      isBuildingsLoading ||
      isWorkspacesLoading ||
      isUserBookingsLoading ||
      isCreateWorkspacePending ||
      isUpdateWorkspacePending ||
      isDeleteWorkspacePending ||
      isCreateBookingPending ||
      isUpdateBookingPending ||
      isDeleteBookingPending,
    [
      isBuildingsLoading,
      isWorkspacesLoading,
      isUserBookingsLoading,
      isCreateWorkspacePending,
      isUpdateWorkspacePending,
      isDeleteWorkspacePending,
      isCreateBookingPending,
      isUpdateBookingPending,
      isDeleteBookingPending,
    ],
  );

  const handleCreateWorkspace: SubmitHandler<Partial<Workspace>> = (data) => {
    createWorkspaceMutation(data, {
      onSuccess: (result) => {
        if (result.success) {
          const newItem = result.data as Workspace;
          setWorkspaces((prev) => [...prev, newItem]);
          showSuccessToast(result.message);
        } else {
          showErrorToast(result.message);
        }
      },
    });
  };

  const handleUpdateWorkspace: SubmitHandler<Partial<Workspace>> = (data) => {
    updateWorkspaceMutation(data, {
      onSuccess: (result) => {
        if (result.success) {
          const newItem = result.data as Workspace;
          setWorkspaces((prev) =>
            prev.map((w) => (w.id === newItem.id ? newItem : w)),
          );
          showSuccessToast(result.message);
        } else {
          showErrorToast(result.message);
        }
      },
    });
  };

  const handleDeleteWorkspace = (id: string) => {
    deleteWorkspaceMutation(id, {
      onSuccess: (result) => {
        if (result.success) {
          setWorkspaces((prev) => prev.filter((item) => item.id !== id));
          showSuccessToast(result.message);
        } else {
          showErrorToast(result.message);
        }
      },
    });
  };

  const handleCreateBooking: SubmitHandler<Partial<Booking>> = (data) => {
    createBookingMutation(data, {
      onSuccess: (result) => {
        if (result.success) {
          //   const newItem = result.data as Booking;
          //   setTotalItems((prev) => prev + 1);
          //   setUserBookings((prev) => [...prev, newItem]);
          refetchUserBookings();
          showSuccessToast(result.message);
        } else {
          showErrorToast(result.message);
        }
      },
    });
  };

  const handleUpdateBooking: SubmitHandler<Partial<Booking>> = (data) => {
    updateBookingMutation(data, {
      onSuccess: (result) => {
        if (result.success) {
          //   const newItem = result.data as Booking;
          //   setUserBookings((prev) =>
          //     prev.map((w) => (w.id === newItem.id ? newItem : w)),
          //   );
          refetchUserBookings();
          showSuccessToast(result.message);
        } else {
          showErrorToast(result.message);
        }
      },
    });
  };

  const handleDeleteBooking = (id: string) => {
    deleteBookingMutation(id, {
      onSuccess: (result) => {
        if (result.success) {
          //   setUserBookings((prev) => prev.filter((item) => item.id !== id));
          setPageNumber(1);
          refetchUserBookings();
          showSuccessToast(result.message);
        } else {
          showErrorToast(result.message);
        }
      },
    });
  };

  const canBook = useMemo(() => {
    const bookingsForToday = userBookings.filter((b) => {
      return isDateNowOrLater(b.date, b.startTime);
    });

    return bookingsForToday.length < 3;
  }, [userBookings]);

  return (
    <>
      <CreateWorkspaceModal
        isOpen={isCreateWorkspaceModalOpen}
        onClose={onCreateWorkspaceModalClose}
        onCreate={(newWorkspace: Partial<Workspace>): void => {
          handleCreateWorkspace(newWorkspace);
        }}
        buildings={buildings}
      />
      <UpdateWorkspaceModal
        isOpen={isUpdateWorkspaceModalOpen}
        onClose={onUpdateWorkspaceModalClose}
        onUpdate={(newWorkspace: Partial<Workspace>): void => {
          handleUpdateWorkspace(newWorkspace);
        }}
        workspace={selectedWorkspace}
      />

      <CreateBookingModal
        isOpen={isCreateBookingModalOpen}
        onClose={onCreateBookingModalClose}
        onCreate={(newBooking: Partial<Booking>): void => {
          handleCreateBooking({ ...newBooking, userId: user?.id ?? '' });
        }}
        workspaces={workspaces}
      />

      <UpdateBookingModal
        isOpen={isUpdateBookingModalOpen}
        onClose={onUpdateBookingModalClose}
        onUpdate={(newBooking: Partial<Booking>): void => {
          handleUpdateBooking(newBooking);
        }}
        booking={selectedBooking}
      />

      <BookingListModal
        isOpen={isBookingListModalOpen}
        onClose={onBookingListModalClose}
        workspace={selectedWorkspace}
      />

      <Stack>
        <Navbar />

        <Container maxW="100%" pt={24} pb={{ base: '12', md: '24' }}>
          <Stack gap={{ base: '8', md: '16' }}>
            <Tabs.Root
              px={{ base: 4, sm: 20, md: 40 }}
              defaultValue="workspaces"
              onValueChange={(d) => {
                // setSelectedTab(d.value as TabType);
              }}
            >
              <HStack justifyContent="space-between" w="full">
                <Heading as="h1" textStyle={{ base: '3xl', md: '4xl' }}>
                  BOOK A PLACE
                </Heading>
              </HStack>

              <Tabs.List gap={6}>
                <Tabs.Trigger value="workspaces" _selected={{ color: 'white' }}>
                  Workspaces
                </Tabs.Trigger>
                <Tabs.Trigger value="bookings" _selected={{ color: 'white' }}>
                  Bookings
                </Tabs.Trigger>
              </Tabs.List>

              <Tabs.Content value="workspaces">
                <HStack justifyContent="flex-end">
                  <Button
                    fontWeight={600}
                    px={2}
                    onClick={onCreateWorkspaceModalOpen}
                    loading={isLoading}
                  >
                    Create Workspace
                  </Button>
                </HStack>
                <VStack mt={4}>
                  <Grid
                    templateColumns={{
                      sm: 'repeat(1, 1fr)',
                      md: 'repeat(2, 1fr)',
                      lg: 'repeat(3, 1fr)',
                    }}
                    gap={6}
                  >
                    {workspaces.map((item) => (
                      <WorkspaceComponent
                        key={item.id}
                        workspace={item}
                        building={buildings.find(
                          (b) => b.id === item.buildingId,
                        )}
                        isPending={isLoading}
                        onUpdate={() => {
                          setSelectedWorkspace(item);
                          onUpdateWorkspaceModalOpen();
                        }}
                        onDelete={() => {
                          handleDeleteWorkspace(item.id ?? '');
                        }}
                        onDetails={() => {
                          setSelectedWorkspace(item);
                          onBookingListModalOpen();
                        }}
                      />
                    ))}
                  </Grid>
                </VStack>
              </Tabs.Content>

              <Tabs.Content value="bookings">
                <HStack justifyContent="flex-end">
                  <Button
                    fontWeight={600}
                    px={2}
                    onClick={onCreateBookingModalOpen}
                    loading={isLoading}
                    disabled={!canBook}
                  >
                    Book a Workspace
                  </Button>
                </HStack>

                <VStack mt={4}>
                  <Grid
                    templateColumns={{
                      sm: 'repeat(1, 1fr)',
                      md: 'repeat(2, 1fr)',
                      lg: 'repeat(3, 1fr)',
                    }}
                    gap={6}
                  >
                    {userBookings
                      // .slice(
                      //   (itemsPage - 1) * ITEMS_PER_PAGE,
                      //   itemsPage * ITEMS_PER_PAGE,
                      // )
                      .map((item) => (
                        <BookingComponent
                          key={item.id}
                          isPending={isLoading}
                          booking={item}
                          workspace={workspaces.find(
                            (w) => w.id === item.workspaceId,
                          )}
                          building={((): Building | undefined => {
                            const workspace = workspaces.find(
                              (w) => w.id === item.workspaceId,
                            );
                            if (!workspace) return undefined;
                            return buildings.find(
                              (b) => b.id === workspace.buildingId,
                            );
                          })()}
                          onUpdate={() => {
                            setSelectedBooking(item);
                            onUpdateBookingModalOpen();
                          }}
                          onDelete={() => {
                            handleDeleteBooking(item.id ?? '');
                          }}
                        />
                      ))}
                  </Grid>

                  {!!userBookings.length && (
                    <HStack justifyContent="center" mt={4}>
                      <Pagination
                        itemsPerPage={ITEMS_PER_PAGE}
                        numOfItems={totalItems}
                        page={pageNumber}
                        setPage={setPageNumber}
                      />
                    </HStack>
                  )}
                </VStack>
              </Tabs.Content>
            </Tabs.Root>
          </Stack>
        </Container>
      </Stack>
    </>
  );
}
