// The only web address that serves the admin. Unset in production means there is no admin at all.
export const ADMIN_HOST = (
  process.env.ADMIN_HOST || (process.env.NODE_ENV === 'development' ? 'admin.localhost:3000' : '')
).toLowerCase();

export const isAdminHost = (host) => Boolean(ADMIN_HOST) && host?.toLowerCase() === ADMIN_HOST;
