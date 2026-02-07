import express from "express";
import { create, getAll, getByCuisine, getByCuisineAndNotBrooklyn, getById, remove, update } from "./restaurant.controller.js";
const router = express.Router();

router.get('/', getAll);
router.get('/cuisine/:cuisine', getByCuisine);
router.get('/:cuisine', getByCuisineAndNotBrooklyn);

// Additional
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

export default router;