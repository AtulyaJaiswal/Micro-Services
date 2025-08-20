const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const PROTO_PATH = path.join(__dirname, '../../protos/product.proto');

const packageDef = protoLoader.loadSync(PROTO_PATH);
const proto = grpc.loadPackageDefinition(packageDef).product;

const client = new proto.ProductService(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

function validateProduct(productId) {
  return new Promise((resolve, reject) => {
    client.GetProductById({ productId }, (err, response) => {
      if (err) return reject(err);
      resolve(response);
    });
  });
}

module.exports = { validateProduct };
