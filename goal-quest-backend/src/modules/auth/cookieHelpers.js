export function sendJwtCookie(res, token) {
  const cookieOptions = {
    maxAge: process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
    httpOnly: true,
  };

  res.cookie('jwt', token, cookieOptions);
}
