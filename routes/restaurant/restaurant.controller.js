import Restaurant from "../../models/Restaurant.js";

export const getAll = async (req, res) => {
  const sort = req.query.sortBy?.toLowerCase() || "asc";
  if (sort !== "asc" && sort !== "desc") {
    return res
      .status(400)
      .json({ error: "Invalid sortBy parameter. Use 'asc' or 'desc'." });
  }

  const restaurants = await Restaurant.find().sortByRestaurantId(
    sort === "asc",
  );
  res.json(restaurants);
};

export const getByCuisine = (req, res) => {
  const cuisine = req.params.cuisine;
  Restaurant.find({ cuisine: cuisine })
    .then((restaurants) => res.json(restaurants))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const getByCuisineAndNotBrooklyn = (req, res) => {
  const cuisine = req.params.cuisine;
  Restaurant.find({ cuisine: cuisine, city: { $ne: "Brooklyn" } })
    .select({
        _id: 0,
        restaurant_id: 0
    })
    .sort({ name: 1 })
    .then((restaurants) => res.json(restaurants))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const getById = (req, res) => {
  const id = req.params.id;
  Restaurant.findById(id)
    .then((restaurant) => {
      if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
      }
      res.json(restaurant);
    })
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const create = (req, res) => {
  const newRestaurant = new Restaurant(req.body);
  newRestaurant
    .save()
    .then((restaurant) => res.status(201).json(restaurant))
    .catch((err) => res.status(400).json({ error: err.message }));
};

export const update = (req, res) => {
  const id = req.params.id;
  Restaurant.findByIdAndUpdate(id, req.body, { new: true, runValidators: true })
    .then((restaurant) => {
      if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
      }
      res.json(restaurant);
    })
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const remove = (req, res) => {
  const id = req.params.id;
  Restaurant.findByIdAndDelete(id)
    .then((restaurant) => {
      if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
      }
      res.json({ message: "Restaurant deleted successfully" });
    })
    .catch((err) => res.status(500).json({ error: err.message }));
};
