import { Booking } from '@/types/bookingTypes';
import { Building } from '@/types/buildingTypes';
import { CustomfetchResponse } from '@/types/globalTypes';
import { COOKIE_TOKEN_KEY, User } from '@/types/userTypes';
import { Workspace } from '@/types/workspaceTypes';

const getToken = () => {
  const match = document.cookie.match(
    new RegExp('(^|; )' + COOKIE_TOKEN_KEY + '=([^;]+)'),
  );
  return match ? match[2] : '';

  // document.cookie
  //     .split('; ')
  //     .find((row) => row.startsWith(`${COOKIE_TOKEN_KEY}=`))
  //     ?.split('=')[1] || '';
};

export async function authenticateUser(email: string, password: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}user/authenticate`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    },
  );
  return (await response.json()) as CustomfetchResponse<{
    token: string;
    user: User;
  }>;
}

export async function signUp(
  name: string,
  lastName: string,
  email: string,
  password: string,
) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}user/sign-up`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, lastName, email, password }),
    },
  );
  return (await response.json()) as CustomfetchResponse<{
    token: string;
    user: User;
  }>;
}

// Buildings
// export async function createBuilding(building: Building) {
//   const token =
//     document.cookie
//       .split('; ')
//       .find((row) => row.startsWith(`${COOKIE_TOKEN_KEY}=`))
//       ?.split('=')[1] || '';

//   const response = await fetch(
//     `${process.env.NEXT_PUBLIC_API_URL}building/create`,
//     {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify(building),
//     },
//   );
//   return (await response.json()) as CustomfetchResponse<Building>;
// }

export async function getAllBuildings() {
  const token = getToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}building/get-all`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return (await response.json()) as CustomfetchResponse<Building[]>;
}

////Workspaces
export async function getWorkspaces() {
  const token = getToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}workspace/get-all`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return (await response.json()) as CustomfetchResponse<Workspace[]>;
}

export async function createWorkspace(workspace: Partial<Workspace>) {
  const token = getToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}workspace/create`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(workspace),
    },
  );

  return (await response.json()) as CustomfetchResponse<Workspace>;
}

export async function updateWorkspace(updates: Partial<Workspace>) {
  const token = getToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}workspace/${updates.id}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    },
  );

  return (await response.json()) as CustomfetchResponse<Workspace>;
}

export async function deleteWorkspace(id: string) {
  const token = getToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}workspace/${id}`,
    {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return (await response.json()) as CustomfetchResponse<Workspace>;
}

//// Bookings
export async function getBookingsByUser(
  userId: string,
  page?: number,
  limit?: number,
) {
  const token = getToken();

  const params = new URLSearchParams();
  if (page !== undefined) params.append('page', String(page));
  if (limit !== undefined) params.append('limit', String(limit));

  const query = params.toString();
  const url = `${
    process.env.NEXT_PUBLIC_API_URL
  }booking/get-by-user/${encodeURIComponent(userId)}${
    query ? `?${query}` : ''
  }`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  return (await response.json()) as CustomfetchResponse<{
    bookings: Booking[];
    pagination: {
      totalItems: number;
      pageNumber: number;
      pageSize: number;
      totalPage: number;
    };
  }>;
}

export async function getBookingsByWorkspace(workspaceId: string) {
  const token = getToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}booking/get-by-workspace/${workspaceId}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return (await response.json()) as CustomfetchResponse<Booking[]>;
}

export async function createBooking(booking: Partial<Booking>) {
  const token = getToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}booking/create`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(booking),
    },
  );

  return (await response.json()) as CustomfetchResponse<Booking>;
}

export async function updateBooking(newBooking: Partial<Booking>) {
  const token = getToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}booking/${newBooking.id}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newBooking),
    },
  );

  return (await response.json()) as CustomfetchResponse<Booking>;
}

export async function deleteBooking(id: string) {
  const token = getToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}booking/${id}`,
    {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return (await response.json()) as CustomfetchResponse<Booking>;
}
