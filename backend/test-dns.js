import dns from 'dns';
const hostname = '_mongodb._tcp.cluster0.rgsjghm.mongodb.net';

console.log('Node.js DNS Servers configured:', dns.getServers());

dns.resolveSrv(hostname, (err, addresses) => {
  if (err) {
    console.error('dns.resolveSrv Error:', err.message, err.code);
  } else {
    console.log('dns.resolveSrv Success:', addresses);
  }
});
