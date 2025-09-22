// utils/tokenCookie.js
export const setRefreshTokenCookie = (res, token) => {
  const days = parseInt(process.env.REFRESH_TOKEN_EXPIRES) || 7;
  res.cookie("refreshToken", token, {
    httpOnly: true,
    sameSite: "Strict",
    maxAge: days * 24 * 60 * 60 * 1000,
  });
};

export const clearRefreshTokenCookie = (res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "Strict",
  });
};

export const getRefreshTokenFromCookie = (req) => {
  return req.cookies.refreshToken;
};
