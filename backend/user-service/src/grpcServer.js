const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');
const User = require('./models/User');

const PROTO_PATH = path.join(__dirname, '../../protos/user.proto');
const packageDef = protoLoader.loadSync(PROTO_PATH);
const proto = grpc.loadPackageDefinition(packageDef).user;

function GetUserById(call, callback) {
  const { userId } = call.request;
  User.findById(userId)
    .then(user => {
      if (!user) return callback(null, { exists: false });
      callback(null, {
        userId: user._id.toString(),
        name: user.name,
        email: user.email,
        exists: true
      });
    })
    .catch(err => callback(err));
}

function startGrpcServer() {
  const server = new grpc.Server();
  server.addService(proto.UserService.service, { GetUserById });
  server.bindAsync('0.0.0.0:50052', grpc.ServerCredentials.createInsecure(), () => {
    console.log('gRPC UserService running on port 50052');
    server.start();
  });
}

module.exports = startGrpcServer;
