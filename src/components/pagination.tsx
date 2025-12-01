import { ButtonGroup, IconButton } from '@chakra-ui/react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { Dispatch, SetStateAction } from 'react';
import { Pagination as ChakraPagination } from '@chakra-ui/react';

interface PaginationProps {
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  itemsPerPage?: number;
  numOfItems?: number;
}

const Pagination = ({
  page,
  setPage,
  itemsPerPage = 2,
  numOfItems = 10,
}: PaginationProps) => {
  return (
    <ChakraPagination.Root
      count={numOfItems}
      pageSize={itemsPerPage}
      page={page}
      onPageChange={({ page: newPage }) => setPage(newPage)}
    >
      <ButtonGroup variant="ghost" size="sm">
        <ChakraPagination.PrevTrigger asChild>
          <IconButton
            aria-label="Previous page"
            color="white"
            bg="transparent"
            _hover={{ bg: 'black', color: 'white' }}
          >
            <LuChevronLeft />
          </IconButton>
        </ChakraPagination.PrevTrigger>

        <ChakraPagination.Context>
          {({ pages }) =>
            pages.map((p, idx) =>
              p.type === 'page' ? (
                <ChakraPagination.Item key={p.value} {...p}>
                  <IconButton
                    aria-label={`Page ${p.value}`}
                    fontWeight={600}
                    color={page === p.value ? 'black' : 'white'}
                    bg={page === p.value ? 'white' : 'transparent'}
                    _hover={{ bg: 'black', color: 'white' }}
                  >
                    {p.value}
                  </IconButton>
                </ChakraPagination.Item>
              ) : (
                <ChakraPagination.Ellipsis
                  key={`ellipsis-${idx}`}
                  index={idx}
                  {...p}
                >
                  <IconButton
                    aria-label="More pages"
                    fontWeight={600}
                    color="white"
                    bg="transparent"
                    _hover={{ bg: 'black', color: 'white' }}
                  >
                    ...
                  </IconButton>
                </ChakraPagination.Ellipsis>
              ),
            )
          }
        </ChakraPagination.Context>

        <ChakraPagination.NextTrigger asChild>
          <IconButton
            aria-label="Next page"
            color="white"
            bg="transparent"
            _hover={{ bg: 'black', color: 'white' }}
          >
            <LuChevronRight />
          </IconButton>
        </ChakraPagination.NextTrigger>
      </ButtonGroup>
    </ChakraPagination.Root>
  );
};

export default Pagination;
