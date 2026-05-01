import http from 'http';

async function checkWebServerConnection(host, port, timeout = 2000) {
  return new Promise((resolve, reject) => {
    const req = http.get(
      {
        host: host,
        port: port,
        path: '/health', // Or another endpoint that indicates server status
        timeout: timeout,
      },
      (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          // Successful response
          res.resume(); // Consume the response body
          resolve(true);
        } else {
          // Server is not responding or returned an error
          res.destroy();
          resolve(false);
        }
      }
    );

    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });

    req.on('error', (err) => {
      req.destroy();
      resolve(false);
    });
  });
}


async function main() {
  const serverAddress = '192.168.1.29';
  const serverPort = 27017;

  const isOnline = await checkWebServerConnection(serverAddress, serverPort);

  if (isOnline) {
    console.log(`Server ${serverAddress}:${serverPort} is online!`);
  } else {
    console.log(`Server ${serverAddress}:${serverPort} is offline.`);
  }
  return isOnline;
}

const connection = main();
console.log(`connection to MongodDb: ${await connection}`);
