// The login is off for now (user, 22 Dec): the deck is open to anyone with the link, and old /login links go
// straight to it. To lock the deck again, restore this file from commit 0b06b0f and put the logout button back in
// index.html (login.html, api/login and lib/session.js are still in place).
export const config = { matcher: ['/login', '/login.html'] };

export default function middleware(request) {
  return Response.redirect(new URL('/', request.url), 307);
}
