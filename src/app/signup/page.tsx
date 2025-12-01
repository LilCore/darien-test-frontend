'use client';

import { useUserStore } from '@/zustandstores/userStore';
import { COOKIE_TOKEN_KEY, COOKIE_USER_KEY, User } from '@/types/userTypes';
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
import { useRouter } from 'next/navigation';
import { signUp } from '@/services/main-api-service';
import { useMutation } from '@tanstack/react-query';
import { showSuccessToast, showErrorToast } from '@/utils/toast';

type Inputs = {
  name: string;
  lastName: string;
  email: string;
  password: string;
  repeatPassword: string;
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
    mutationFn: ({ name, lastName, email, password }: Inputs) =>
      signUp(name, lastName, email, password),
  });

  const handleSignUp: SubmitHandler<Inputs> = (data) => {
    mutate(data, {
      onSuccess: (result) => {
        console.log(result);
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
          showErrorToast(result.message || 'Sign up failed');
        }
      },
    });
  };

  return (
    <Container maxW="md" py={{ base: '12', md: '24' }}>
      <Stack gap="8">
        <Stack gap={{ base: '2', md: '3' }} textAlign="center">
          <Heading size={{ base: '2xl', md: '3xl' }}>
            Create your account
          </Heading>
        </Stack>

        <form onSubmit={handleSubmit(handleSignUp)}>
          <Stack gap="6">
            <Stack gap="5">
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
                <Field.Label>Last Name</Field.Label>
                <Input
                  type="text"
                  {...register('lastName', {
                    required: 'Last name is required',
                  })}
                />
                {errors.lastName && (
                  <Text color="red.500" fontSize="sm">
                    {errors.lastName.message}
                  </Text>
                )}
              </Field.Root>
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
              <Field.Root>
                <Field.Label>Repeat Password</Field.Label>
                <Input
                  type="password"
                  {...register('repeatPassword', {
                    required: 'Repeat password is required',
                    validate: (value) =>
                      value ===
                      (typeof window !== 'undefined'
                        ? (
                            document.querySelector(
                              'input[name="password"]',
                            ) as HTMLInputElement
                          )?.value
                        : undefined)
                        ? true
                        : 'Passwords do not match',
                  })}
                />
                {errors.repeatPassword && (
                  <Text color="red.500" fontSize="sm">
                    {errors.repeatPassword.message}
                  </Text>
                )}
              </Field.Root>
            </Stack>
            <Stack gap="4">
              <Button type="submit" loading={isPending}>
                Sign up
              </Button>
            </Stack>
          </Stack>
        </form>

        <Text textStyle="sm" color="fg.muted" textAlign="center">
          Already have an account?{' '}
          <Link variant="underline" href="/login">
            Sign in
          </Link>
        </Text>
      </Stack>
    </Container>
  );
};

export default function Signup() {
  return (
    <Stack minH="100vh" justify="center" align="center">
      <Form />
    </Stack>
  );
}
