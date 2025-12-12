const { getLedger, postLedger, putLedger, deleteLedger } = require("../controller/ledgerController")
const auth = require("../middelwere/auth")

const route = require("express").Router()

route.get("/",getLedger)
route.post("/",auth,postLedger)
route.get("/:id",getLedger)
route.put("/:id",auth,putLedger)
route.delete("/:id",auth,deleteLedger)

module.exports = route


