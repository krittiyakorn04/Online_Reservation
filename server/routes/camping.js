const express = require("express");
const router = express.Router();
//Controllers
const {
  listCamping,
  readCamping,
  createCamping,
  updateCamping,
  deleteCamping,
  actionFavorite,
  listFavorites,
  filterCamping
} = require("../controllers/camping");

const { authCheck } = require('../middlewares/auth')


// @ENDPOINT http://localhost:5000/api/camping
// @METHOD GET [list camping] ข้อมูลทั้งหมด
// @ACCESS Public
router.get("/campings/:id", listCamping);

// @ENDPOINT http://localhost:5000/api/camping/id
// @METHOD GET [read camping] แค่อันเดียว
// @ACCESS Public
router.get("/camping/:id", readCamping);

// @ENDPOINT http://localhost:5000/api/camping
// @METHOD POST [create camping]
// @ACCESS Private
router.post("/camping",authCheck, createCamping);

// @ENDPOINT http://localhost:5000/api/camping/id
// @METHOD PUT [edit camping]
// @ACCESS Private
router.put("/camping/:id", updateCamping);

// @ENDPOINT http://localhost:5000/api/camping/id
// @METHOD DELETE [delete camping]
// @ACCESS Private
router.delete("/camping/:id", deleteCamping);

router.post("/favorite",authCheck,actionFavorite)

router.get("/favorites",authCheck,listFavorites)

//filter
router.get("/filter-camping",filterCamping)




module.exports = router;
