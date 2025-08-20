const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');
const Product = require('./models/Product');

const PROTO_PATH = path.join(__dirname, '../../protos/product.proto');

const packageDef = protoLoader.loadSync(PROTO_PATH);
const proto = grpc.loadPackageDefinition(packageDef).product;

function GetProductById(call, callback) {
  const { productId } = call.request;
  Product.findById(productId)
    .then(product => {
      if (!product) {
        return callback(null, { exists: false });
      }
      callback(null, {
        productId: product._id.toString(),
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        exists: true
      });
    })
    .catch(err => callback(err));
}

function startGrpcServer() {
  const server = new grpc.Server();
  server.addService(proto.ProductService.service, { GetProductById });
  server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
    console.log('gRPC ProductService running on port 50051');
    server.start();
  });
}

module.exports = startGrpcServer;
