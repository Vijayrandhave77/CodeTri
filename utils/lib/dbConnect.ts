import mongoose from "mongoose";

export default async function dbConnect() {
  mongoose.connect(
    // `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASS}@kodetritechnologies.o4cvr9a.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=Kodetritechnologies`,
    `mongodb+srv://kodetritechnologies:vijayrandhave@kodetritechnologies.o4cvr9a.mongodb.net/codetri`
  );

  const db = mongoose.connection;

  db.on("connected", () => {
    console.log("mongodb server is connected");
  });

  db.on("error", (err) => {
    console.log(err);
  });

  db.on("disconnected", () => {
    console.log("mongodb server is disconnected");
  });
}
