import jwt from 'jsonwebtoken';

function jwtSignAsync(payload, secretKey, options) {
  return new Promise((resolve, reject) => {
    jwt.sign(payload, secretKey, options, (error, token) => {
      if (error) reject(error);
      resolve(token);
    });
  });
}

function jwtVerifyAsync(token, secretKey) {
  return new Promise((resolve, reject) => {
    jwt.verify(token, secretKey, (error, decoded) => {
      if (error) reject(error);
      resolve(decoded);
    });
  });
}

export async function signJwtToken(userId) {
  const token = await jwtSignAsync({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  return token;
}

export async function verifyJwtToken(token) {
  const decoded = await jwtVerifyAsync(token, process.env.JWT_SECRET);
  return decoded;
}
