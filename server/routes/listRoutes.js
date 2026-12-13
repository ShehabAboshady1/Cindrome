import express from "express";
import { ensureAuthenticated } from "../middleware/auth.js";
import * as listController from "../controllers/listController.js";

const router = express.Router();

// Public list pages and explore API
router.get("/lists", listController.renderListsPage);
router.get("/single-list", listController.renderSingleList);
router.get("/api/lists/explore", listController.exploreListsApi);

// Protected endpoints for list CRUD operations
router.post(
  "/api/lists/create",
  ensureAuthenticated,
  listController.createList,
);
router.put("/api/lists/:id", ensureAuthenticated, listController.updateList);
router.delete("/api/lists/:id", ensureAuthenticated, listController.deleteList);

router.post(
  "/api/lists/:id/like",
  ensureAuthenticated,
  listController.toggleListLike,
);
router.post(
  "/api/lists/:id/comment",
  ensureAuthenticated,
  listController.addListComment,
);
router.post(
  "/api/list-comments/:id/like",
  ensureAuthenticated,
  listController.toggleListCommentLike,
);

export default router;
