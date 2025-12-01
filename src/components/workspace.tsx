import { Heading, HStack, Text, Stack, IconButton } from '@chakra-ui/react';
import { FaRegEdit } from 'react-icons/fa';
import { MdDeleteOutline } from 'react-icons/md';
import { CiCircleList } from 'react-icons/ci';
import { Workspace, WORKSPACE_TYPE_LABELS } from '@/types/workspaceTypes';
import { Building } from '@/types/buildingTypes';
import { FaRegBuilding } from 'react-icons/fa';
import { CiLocationOn } from 'react-icons/ci';
import { BsPeople } from 'react-icons/bs';
import { FiType } from 'react-icons/fi';

export const WorkspaceComponent = ({
  workspace,
  building,
  isPending,
  onDelete,
  onUpdate,
  onDetails,
}: {
  workspace: Workspace;
  building?: Building;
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
      gap="7"
      bg="bg.panel"
      pos="relative"
      flex="1"
      rounded="l3"
      color="black"
      align={{ base: 'center', md: 'stretch' }}
    >
      <Heading fontWeight="medium">{workspace.name}</Heading>

      <Text lineClamp="3" height="62px">
        {workspace.description}
      </Text>

      <Stack>
        <Heading
          fontWeight="medium"
          size="sm"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <FiType /> {WORKSPACE_TYPE_LABELS[workspace.type]}
        </Heading>
        <Heading
          fontWeight="medium"
          size="sm"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <BsPeople />
          {workspace.capacity}
        </Heading>
        <Heading
          fontWeight="medium"
          size="sm"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <CiLocationOn /> {workspace.reference}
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
          aria-label="open details"
          variant="outline"
          size={{ base: 'sm', md: 'md' }}
          loading={isPending}
          onClick={onDetails}
        >
          <CiCircleList />
        </IconButton>{' '}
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
