'use client';

import {
  Button,
  Container,
  Field,
  Heading,
  Input,
  Link,
  Stack,
  Text,
} from '@chakra-ui/react';

import { useForm, SubmitHandler } from 'react-hook-form';
import { useUserStore } from '@/zustandstores/userStore';
import { COOKIE_TOKEN_KEY, COOKIE_USER_KEY, User } from '@/types/userTypes';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { authenticateUser } from '@/services/main-api-service';
import { showSuccessToast, showErrorToast } from '@/utils/toast';

type Inputs = {
  email: string;
  password: string;
};

const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();
  const setUser = useUserStore((state) => state.setUser);
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: Inputs) =>
      authenticateUser(email, password),
  });

  const handleLogin: SubmitHandler<Inputs> = (data) => {
    mutate(data, {
      onSuccess: (result) => {
        if (result.success) {
          const token = result.data.token;
          const user: User = result.data.user;
          setUser(user);
          document.cookie = `${COOKIE_USER_KEY}=${encodeURIComponent(
            JSON.stringify(user),
          )}; path=/;`;

          document.cookie = `${COOKIE_TOKEN_KEY}=${token}; path=/;`;
          showSuccessToast(result.message);
          router.refresh();
        } else {
          showErrorToast(result.message || 'Login failed');
        }
      },
      onError: () => {
        showErrorToast('An error occurred during login');
      },
    });
  };

  return (
    <Container maxW="md" py={{ base: '12', md: '24' }}>
      <Stack gap="8">
        <Stack gap={{ base: '2', md: '3' }} textAlign="center">
          <Heading size={{ base: '2xl', md: '3xl' }}>Welcome back</Heading>
        </Stack>

        <form onSubmit={handleSubmit(handleLogin)}>
          <Stack gap="6">
            <Stack gap="5">
              <Field.Root>
                <Field.Label>Email</Field.Label>
                <Input
                  type="email"
                  {...register('email', { required: 'Email is required' })}
                />
                {errors.email && (
                  <Text color="red.500" fontSize="sm">
                    {errors.email.message}
                  </Text>
                )}
              </Field.Root>
              <Field.Root>
                <Field.Label>Password</Field.Label>
                <Input
                  type="password"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                />
                {errors.password && (
                  <Text color="red.500" fontSize="sm">
                    {errors.password.message}
                  </Text>
                )}
              </Field.Root>
            </Stack>
            <Stack gap="4">
              <Button type="submit" loading={isPending}>
                Log In
              </Button>
            </Stack>
          </Stack>
        </form>

        <Text textStyle="sm" color="fg.muted" textAlign="center">
          Don&apos;t have an account?{' '}
          <Link variant="underline" href="/signup">
            Sign up
          </Link>
        </Text>
      </Stack>
    </Container>
  );
};

export default function Login() {
  return (
    <Stack minH="100vh" justify="center" align="center">
      <Form />
    </Stack>
  );
}
