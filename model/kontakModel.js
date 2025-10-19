import mongoose from "mongoose";

const kontakSchema = new mongoose.Schema(
    {
    name : {
            type: String,  
            required: true,
            trim: true,
    },
    phone : {
        type: String,
        unique: true,
        required: true,
    },
    email : {
        type: String,
        trim: true, 
        required: true,
        }
    },
    {timestamps: true }
)

const kontakModel = new mongoose.model("Kontak", kontakSchema)
export default kontakModel;
