// Fixed teaching samples signed once with a disposable key. Only the public key is retained.
const publicKey = {
  key_ops: ["verify"],
  ext: true,
  kty: "EC",
  x: "mx_8J72Qln3kSGv5YayxZKRyyieQASY0UX_gJMttWuA",
  y: "vs4bVbNVUHko_ETOS2vTu7aEf7Y7SM--mpTCFWSGEBY",
  crv: "P-256",
};
export const notices = [
  "Edition 1 · Talk in Room A",
  "Edition 1 · Talk in Room B",
  "Edition 2 · Talk in Room B",
];
const signatures = [
  "eOUncyy86ikNw0wNg7yWN19uW6gYABg5UnLfXNm5yMiP6cBiQDnW9DrD96z1W6hL5kKiCX3G6Jbixc4TFeVvUw==",
  "eOUncyy86ikNw0wNg7yWN19uW6gYABg5UnLfXNm5yMiP6cBiQDnW9DrD96z1W6hL5kKiCX3G6Jbixc4TFeVvUw==",
  "5m8CZrR5gTeNBlvOIjCAV18NBsI0mxoH9DL63+04xdQ93CROFLsDkT0yYb8FAS14oTPht8aZQ4aEp4lqsX0Qkg==",
];

export async function verifyNotice(index: number) {
  const key = await crypto.subtle.importKey(
    "jwk",
    publicKey,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["verify"],
  );
  const bytes = Uint8Array.from(atob(signatures[index]), (c) =>
    c.charCodeAt(0),
  );
  return crypto.subtle.verify(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    bytes,
    new TextEncoder().encode(notices[index]),
  );
}
