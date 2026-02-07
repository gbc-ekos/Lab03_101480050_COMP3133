import mongoose from "mongoose";

const RestaurantSchema = new mongoose.Schema({
  address: {
    building: { type: String },
    street: { type: String },
    zipcode: { type: String },
  },
  city: { type: String },
  cuisine: { type: String },
  name: { type: String },
  restaurant_id: { type: Number, required: true },
});

RestaurantSchema.post("init", (doc) => {
  console.log("%s has been initialized from the db", doc._id);
});

RestaurantSchema.post("validate", (doc) => {
  console.log("%s has been validated (but not saved yet)", doc._id);
});

RestaurantSchema.post("save", (doc) => {
  console.log("%s has been saved", doc._id);
});

RestaurantSchema.post("remove", (doc) => {
  console.log("%s has been removed", doc._id);
});

RestaurantSchema.query.sortByRestaurantId = function (ascending = true) {
  return this.sort({ restaurant_id: ascending ? 1 : -1 });
};

export default mongoose.model("Restaurant", RestaurantSchema);
