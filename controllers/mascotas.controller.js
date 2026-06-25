import Mascota from "../models/mascota.js";

const getMascotas = async (req, res) => {
  const mascotas = await Mascota.find({ match: false });
  res.json({
    mascotas,
  });
};

const updateMascotas = async (req, res) => {
  const { id } = req.params;
  const { match } = req.body;
  console.log(match);
  console.log(id);
  await Mascota.findByIdAndUpdate(id, { match });

  res.json({
    message: "Match update",
  });
};

export { getMascotas, updateMascotas };
