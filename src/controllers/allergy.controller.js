import prisma from "../../prisma/prismaClient.js";

export const addAllergy = async (req, res) => {
  const allergy = await prisma.allergyProfile.create({
    data: {
      name: req.body.name,
      userId: req.user.userId
    }
  });
  res.json(allergy);
};
