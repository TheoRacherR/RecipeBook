import { RoleUser } from '@config/enums/User.enum';

export interface VerifierToken {
    isConnected: boolean;
    id: string;
    role: RoleUser;
    isAdmin: boolean;
}
