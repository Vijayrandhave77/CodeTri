// import mongoose from "mongoose";

// export default async function dbConnect() {
//   mongoose.connect(
//     `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASS}@kodetritechnologies.o4cvr9a.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=Kodetritechnologies`,

//   );

//   const db = mongoose.connection;

//   db.on("connected", () => {
//     console.log("mongodb server is connected");
//   });

//   db.on("error", (err) => {
//     console.log(err);
//   });

//   db.on("disconnected", () => {
//     console.log("mongodb server is disconnected");
//   });
// }
import mongoose from "mongoose";

let isConnected = false;

export default async function dbConnect() {
  if (isConnected) return;

  try {
    const db = await mongoose.connect(
      // `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASS}@kodetritechnologies.o4cvr9a.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=Kodetritechnologies`
      "mongodb://127.0.0.1:27017/kodetri"
    );

    isConnected = db.connections[0].readyState === 1;

    console.log("MongoDB Connected ✅");
  } catch (error) {
    console.error("MongoDB Connection Error ❌", error);
  }
}
