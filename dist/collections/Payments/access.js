/** Staff with a user session can read; REST writes are closed (IPN uses overrideAccess). */
const authenticated = ({ req: { user } }) => Boolean(user);
const deny = () => false;
export const access = {
    read: authenticated,
    create: deny,
    update: deny,
    delete: deny,
};
