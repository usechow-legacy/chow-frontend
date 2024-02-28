import type { JwtPayload } from 'jwt-decode';

export default interface CustomJwtPayload extends JwtPayload {
  email: string;
}
