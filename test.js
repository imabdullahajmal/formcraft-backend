import dns from "node:dns/promises";

try {
  const records = await dns.resolveSrv(
    "_mongodb._tcp.formcraft.7exc3j7.mongodb.net"
  );
  console.log(records);
} catch (err) {
  console.error(err);
}