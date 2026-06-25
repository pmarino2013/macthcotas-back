import { Schema, model } from "mongoose";

const mascotaSchema = new Schema({
  nombre: {
    type: String,
    require: true,
  },
  edad: {
    type: String,
    require: true,
  },
  raza: {
    type: String,
    require: true,
  },
  descripcion: {
    type: String,
  },
  imagen: {
    type: String,
  },
  personalidad: {
    type: String,
  },
  match: {
    type: Boolean,
    default: false,
  },
});

export default model("Mascota", mascotaSchema);
