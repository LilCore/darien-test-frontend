'use client';

import { COOKIE_TOKEN_KEY, COOKIE_USER_KEY } from '@/types/userTypes';
import { useUserStore } from '@/zustandstores/userStore';
import { Avatar, HStack, Image, Menu, Portal } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect } from 'react';

export const Navbar = () => {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const setUser = useUserStore((state) => state.setUser);

  useEffect(() => {
    const cookieUser = document.cookie
      .split('; ')
      .find((row) => row.startsWith('user='))
      ?.split('=')[1];
    const decodedCookieUser = cookieUser
      ? JSON.parse(decodeURIComponent(cookieUser))
      : null;

    setUser(decodedCookieUser);
  }, [setUser]);

  const logout = useCallback(() => {
    setUser(null);

    //Sets user cookie
    document.cookie = `${COOKIE_USER_KEY}=${encodeURIComponent(
      JSON.stringify({}),
    )}; path=/;`;

    document.cookie = `${COOKIE_TOKEN_KEY}=${encodeURIComponent(
      JSON.stringify({}),
    )}; path=/;`;
    router.refresh();
  }, [setUser, router]);

  return (
    <HStack
      bg="white"
      height={70}
      w="full"
      display="flex"
      alignItems="center"
      borderBottom="1px gray solid"
      position="fixed"
      top={0}
      zIndex={1}
      justify="space-between"
      p={4}
    >
      <Image alt="quakecash" src={`/next.svg`} height="100%" />

      <Menu.Root positioning={{ placement: 'right-end' }}>
        <Menu.Trigger rounded="full" focusRing="outside" cursor="pointer">
          <Avatar.Root size="lg">
            <Avatar.Fallback name={`${user?.name} ${user?.lastName}`} />
            <Avatar.Image src="https://bit.ly/sage-adebayo" cursor="pointer" />
          </Avatar.Root>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content>
              <Menu.Item value="logout" onClick={logout} cursor="pointer" p={2}>
                Logout
              </Menu.Item>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
    </HStack>
  );
};
