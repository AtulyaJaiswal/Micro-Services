const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const PROTO_PATH = path.join(__dirname, '../../protos/user.proto');

const packageDef = protoLoader.loadSync(PROTO_PATH);
const proto = grpc.loadPackageDefinition(packageDef).user;

const client = new proto.UserService(
  'localhost:50052',
  grpc.credentials.createInsecure()
);

function validateUser(userId) {
  return new Promise((resolve, reject) => {
    client.GetUserById({ userId }, (err, response) => {
      if (err) return reject(err);
      resolve(response);
    });
  });
}

module.exports = { validateUser };
