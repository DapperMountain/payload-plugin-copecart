import type { Access, CollectionConfig } from 'payload'

/** Staff with a user session can read; REST writes are closed (IPN uses overrideAccess). */
const authenticated: Access = ({ req: { user } }) => Boolean(user)

const deny: Access = () => false

export const access: NonNullable<CollectionConfig['access']> = {
  read: authenticated,
  create: deny,
  update: deny,
  delete: deny,
}
