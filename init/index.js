// const mongoose = require("mongoose");
// const initdata = require("./data.js");
// const listing = require("../models/listing.js");

// const mongo_url="mongodb://127.0.0.1:27017/wonderlust";

// const initDB = async () => {
//   await listing.deleteMany({});
//   await listing.insertMany(initData.data);
//   console.log("data was initialized");
// };

// main()
//   .then(async () => {
//     console.log("connected to db");
//     await initDB(); // connect hone ke baad hi run karo
//   })
//   .catch((err) => {
//     console.log(err);
//   });
const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");

const mongo_url = "mongodb://127.0.0.1:27017/wonderlust";

async function main() {
  await mongoose.connect(mongo_url);
}

main()
  .then(() => {
    console.log("connected to db");
    initDB();
  })
  .catch((err) => {
    console.log(err);
  });

const initDB = async () => {
  await Listing.deleteMany({});
  initdata.data = initdata.data.map((obj) => ({
    ...obj,
    owner: "6a65017c543e43ce6405dc91",
}));
  await Listing.insertMany(initdata.data);
  console.log("data was initialized");
};
