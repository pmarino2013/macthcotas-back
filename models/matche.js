import { Schema, model } from "mongoose";

const matcheSchema = new Schema({
  mascota_id: {
    type: Schema.Types.ObjectId,
    ref: "Mascota",
    require: true,
  },
  fecha: {
    type: String,
  },
});

export default model("Matche", matcheSchema);
