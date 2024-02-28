import { buildApiLink } from '~/constants';
import type { UserType } from '~/interfaces/common';

export type GetUserType = (id: number, token: string) => Promise<UserType>;

/**
 * Fetches a user from the API.
 *
 * @param id User id
 * @param token Access token
 * @returns User object
 * @author Mandeep Singh <sonomandeep@gmail.com>
 */
export const getUser: GetUserType = async (id, token) => {
  try {
    const userResponse = await fetch(buildApiLink(`/admins/${id}`), {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const user: UserType = await userResponse.json();
    return user;
  } catch (error) {
    console.log({ message: `getUser: ${id}, ${token}`, error });
    throw error;
  }
};
