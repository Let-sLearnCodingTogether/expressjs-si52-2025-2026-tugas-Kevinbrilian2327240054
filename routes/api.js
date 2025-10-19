import express from "express"
import * as kontakController from "../controllers/kontakController.js"

const api = express.Router()

api.get("/kontak", kontakController.listKontak)
api.post("/kontak", kontakController.createNewKontak) 
api.put("/kontak/:id", kontakController.updateKontak)
api.delete("/kontak/:id", kontakController.deleteKontak)


export default api