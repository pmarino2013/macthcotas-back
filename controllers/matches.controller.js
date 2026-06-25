import { trusted } from "mongoose";
import Matche from "../models/matche.js";

const getMatches = async (req, res) => {
  const matches = await Matche.find().populate("mascota_id", "nombre imagen");
  res.json({
    matches,
  });
};

const addMatch = async (req, res) => {
  try {
    const { mascota_id } = req.body;

    const datos = new Matche({
      mascota_id,
    });

    await datos.save();
    // const matches = await Matche.find();
    res.status(201).json({
      menssage: "Match ok",
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

const deleteMatch = async (req, res) => {
  try {
    const { id } = req.params;
    await Matche.findByIdAndDelete(id);
    res.status(200).json({
      menssage: "Match delete",
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

export { getMatches, addMatch, deleteMatch };
