//use ShopExDB;
//switched to db ShopExDB
db.products.insertMany([
  {
    productName: "Wireless Mouse",
    category: "Electronics",
    price: 899,
    stock: 120,
    rating: 4.5
  },
  {
    productName: "Cotton T-Shirt",
    category: "Fashion",
    price: 499,
    stock: 60,
    rating: 4.2
  }
])

//Output
//{
  //acknowledged: true,
  //insertedIds: {
    //'0': ObjectId('6890d9dfc24b57360fa12d3b'),
    //'1': ObjectId('6890d9dfc24b57360fa12d3c')
  //}
//}
//Create a customer collection 
db.customers.insertOne({
  name: "Ravi Kumar",
  email: "ravi@example.com",
  city: "Mumbai",
  registeredOn: new Date("2022-01-01")
})

//Output
// {
//   acknowledged: true,
//   insertedId: ObjectId('6890d9f3c24b57360fa12d3d')
// }
//Create an order collection 
db.orders.insertOne({
  customerId: ObjectId("68909ce1feab00f4efeec4a9"),
  orderDate: new Date("2023-08-01"),
  items: [
    { productId: ObjectId("68909bca23cb52484eeec4a9"), quantity: 2, price: 899 }
  ],
  totalAmount: 1798,
  shippingCity: "Mumbai",
  status: "Delivered"
})

//Output
// {
//   acknowledged: true,
//   insertedId: ObjectId('6890da0ac24b57360fa12d3e')
// }
//Step 3: Performing CRUD operations 

//Updating product stock
// Updating Stock After Order
db.products.updateOne(
  { _id: ObjectId("68909bca23cb52484eeec4a9") },
  { $inc: { stock: -2 } }
)

//Output
// {
//   acknowledged: true,
//   insertedId: null,
//   matchedCount: 0,
//   modifiedCount: 0,
//   upsertedCount: 0
// }
//Read orders 
db.orders.find({ customerId: ObjectId("68909ce1feab00f4efeec4a9") })

//Output
// {
//   _id: ObjectId('6890da0ac24b57360fa12d3e'),
//   customerId: ObjectId('68909ce1feab00f4efeec4a9'),
//   orderDate: 2023-08-01T00:00:00.000Z,
//   items: [
//     {
//       productId: ObjectId('68909bca23cb52484eeec4a9'),
//       quantity: 2,
//       price: 899
//     }
//   ],
//   totalAmount: 1798,
//   shippingCity: 'Mumbai',
//   status: 'Delivered'
// }
//Delete inactive customer 
db.customers.deleteMany({
  registeredOn: { $lt: new Date("2021-01-01") }
})

//Output
// {
//   acknowledged: true,
//   deletedCount: 0
// }
//Step 4: INdexing and Query optimisation 

//Create an index on product category 
db.products.createIndex({category : 1})
category_1
// Query with explain Plan
db.products.find({category: "Electronics"}).explain("executionStats")

//Output
// {
//         advanced: 1,
//         needTime: 0,
//         needYield: 0,
//         saveState: 1,
//         restoreState: 1,
//         isEOF: 1,
//         keyPattern: {
//           category: 1
//         },
//         indexName: 'category_1',
//         isMultiKey: false,
//         multiKeyPaths: {
//           category: []
//         },
//         isUnique: false,
//         isSparse: false,
//         isPartial: false,
//         indexVersion: 2,
//         direction: 'forward',
//         indexBounds: {
//           category: [
//             '["Electronics", "Electronics"]'
//           ]
//         },
//         keysExamined: 1,
//         seeks: 1,
//         dupsTested: 0,
//         dupsDropped: 0
//       }
//     }
//   },
//   queryShapeHash: '0321AE8D013B9F9822EEDF021D3691F38D44A3BA13DC00995642DB9AD89B765D',
//   command: {
//     find: 'products',
//     filter: {
//       category: 'Electronics'
//     },
//     '$db': 'ShopExDB'
//   },
//   serverInfo: {
//     host: 'DELL',
//     port: 27017,
//     version: '8.0.12',
//     gitVersion: 'b60fc6875b5fb4b63cc0dbbd8dda0d6d6277921a'
//   },
//   serverParameters: {
//     internalQueryFacetBufferSizeBytes: 104857600,
//     internalQueryFacetMaxOutputDocSizeBytes: 104857600,
//     internalLookupStageIntermediateDocumentMaxSizeBytes: 104857600,
//     internalDocumentSourceGroupMaxMemoryBytes: 104857600,
//     internalQueryMaxBlockingSortMemoryUsageBytes: 104857600,
//     internalQueryProhibitBlockingMergeOnMongoS: 0,
//     internalQueryMaxAddToSetBytes: 104857600,
//     internalDocumentSourceSetWindowFieldsMaxMemoryBytes: 104857600,
//     internalQueryFrameworkControl: 'trySbeRestricted',
//     internalQueryPlannerIgnoreIndexWithCollationForRegex: 1
//   },
//   ok: 1
// }
//Step 5:  Aggregation queries 

//Average Order Value by City
db.orders.aggregate([ 
{ $group: { _id: "$shippingCity", avgOrder: { $avg: "$totalAmount" } } }
])

//Output
// {
//   _id: 'Mumbai',
//   avgOrder: 1798
// }
//Top 3 Products by quantity sold 
db.orders.aggregate([ 
{ $unwind: "$items" },
{ $group: { _id: "$items.productId", totalSold: { $sum: "$items.quantity" } } },
  { $sort: { totalSold: -1 } },
 { $limit: 3 }
])
//Output
// [ { _id: ObjectId('68909bca23cb52484eeec4a9'), totalSold: 2 } ]