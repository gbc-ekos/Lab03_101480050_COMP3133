import Restaurant from "../../models/Restaurant.js";

export const getAll = async (req, res) => {
  const sort = req.query.sortBy?.toLowerCase() || "asc";
  if (sort !== "asc" && sort !== "desc") {
    return res
      .status(400)
      .json({ error: "Invalid sortBy parameter. Use 'asc' or 'desc'." });
  }

  const restaurants = await Restaurant.find().sortByRestaurantId(sort === "asc");
  res.json(restaurants);
};

export const getByCuisine = (req, res) => {};

export const getByCuisineAndNotBrooklyn = (req, res) => {};

export const getById = (req, res) => {};

export const create = (req, res) => {};

export const update = (req, res) => {};

export const remove = (req, res) => {};
