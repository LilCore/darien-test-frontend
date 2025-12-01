import {
  Box,
  Heading,
  HStack,
  Text,
  Stack,
  IconButton,
  Tag,
} from '@chakra-ui/react';
import { FaRegStar, FaStar, FaRegEdit } from 'react-icons/fa';
import { MdDeleteOutline } from 'react-icons/md';
import { FaRegEye } from 'react-icons/fa6';
import { Workspace, WORKSPACE_TYPE_LABELS } from '@/types/workspaceTypes';
import { Building } from '@/types/buildingTypes';
import { FaRegBuilding } from 'react-icons/fa';
import { CiLocationOn } from 'react-icons/ci';
import { BsPeople } from 'react-icons/bs';
import type { WorkspaceType } from '@/types/workspaceTypes';
import { FiType } from 'react-icons/fi';
import { Booking } from '@/types/bookingTypes';

export const BookingComponent = ({
  workspace,
  building,
  booking,
  isPending,
  onDelete,
  onUpdate,
}: {
  workspace?: Workspace;
  building?: Building;
  booking: Booking;
  isPending: boolean;
  onDelete?: () => void;
  onUpdate?: () => void;
  onDetails?: () => void;
}) => {
  return (
    <Stack
      w="300px"
      p="4"
      borderWidth="1px"
      gap="5"
      bg="bg.panel"
      pos="relative"
      flex="1"
      rounded="l3"
      color="black"
      align={{ base: 'center', md: 'stretch' }}
    >
      <HStack gap={3} wrap="wrap" w="100%" align="center">
        <Box>
          <Text fontSize="xs" color="gray.500">
            Date
          </Text>
          <Text fontWeight="semibold">{booking?.date ?? 'No date'}</Text>
        </Box>

        <Box>
          <Text fontSize="xs" color="gray.500">
            Start
          </Text>
          <Text fontWeight="semibold">{booking?.startTime ?? '--:--'}</Text>
        </Box>

        <Box>
          <Text fontSize="xs" color="gray.500">
            End
          </Text>
          <Text fontWeight="semibold">{booking?.endTime ?? '--:--'}</Text>
        </Box>
      </HStack>

      <Heading fontWeight="medium">{workspace?.name}</Heading>

      <Text lineClamp="3" height="62px">
        {workspace?.description}
      </Text>

      <Stack>
        <Heading
          fontWeight="medium"
          size="sm"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <FiType /> {WORKSPACE_TYPE_LABELS?.[workspace?.type as WorkspaceType]}
        </Heading>
        <Heading
          fontWeight="medium"
          size="sm"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <BsPeople />
          {workspace?.capacity}
        </Heading>
        <Heading
          fontWeight="medium"
          size="sm"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <CiLocationOn /> {workspace?.reference}
        </Heading>
        <Heading
          fontWeight="medium"
          size="sm"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <FaRegBuilding />
          {building?.name || 'No Building'}
        </Heading>
      </Stack>

      {/* Footer */}
      <HStack justifyContent="end">
        <IconButton
          aria-label="update"
          variant="outline"
          size={{ base: 'sm', md: 'md' }}
          loading={isPending}
          onClick={onUpdate}
        >
          <FaRegEdit />
        </IconButton>{' '}
        <IconButton
          aria-label="delete"
          variant="outline"
          size={{ base: 'sm', md: 'md' }}
          loading={isPending}
          onClick={onDelete}
        >
          <MdDeleteOutline />
        </IconButton>
      </HStack>
    </Stack>
  );
};
