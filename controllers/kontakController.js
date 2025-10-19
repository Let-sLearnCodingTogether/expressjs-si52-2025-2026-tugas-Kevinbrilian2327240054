import { response } from "express"
import kontakModel from "../model/kontakModel.js"

export const listKontak = async (req, res) => {
    try {
        const data = await kontakModel.find({})

        res.status(200).json({
            message: "Daftar Kontak",
            data: data
        })

    } catch (error) {
        res.status(500).json({
            message: error,
            data: null 
        })
    }
}

export const createNewKontak = async (req, res) => {
    try {
        const request = req.body

        console.log(request)

        const response = await kontakModel.create({
            name : request.name,
            phone : request.phone,
            email : request.email
        })

        res.status(201).json({
            kontak : "Kontak berhasil ditambahkan",
            data : response
        })
    } catch (error) {
        res.status(500).json({
            error : error.message
        })
    }
}

export const updateKontak = async (req, res) => {
    try {
        const id = req.params?.id
        const request = req.body

        if(!id){
            return res.status(500).json({
                message : "Nomor Telepon wajib diisi",
                data : response
            })
        }

        console.log(request)
        const response = await kontakModel.findByIdAndUpdate(id,{
            name : request.name,
            phone : request.phone,
            email : request.email
        })

        if(!response) {
            return res.status(500).json({
                message : "Kontak gagal diupdate",
                data : response
            })
        }

        return res.status(200).json({
            message : "Kontak berhasil diupdate",
            data : response
        })

    } catch (error) {
        res.status(500).json({
            message: error,
            data: null 
        }) 
    }
}

export const deleteKontak = async (req, res) => {
    try {
        const id = req.params.id

        if(!id) {
            res.status(204).json({
                message : "Nomor Telepon wajib diisi",
                data : response
            })
        }

        const response = await kontakModel.findByIdAndDelete(id)

        if(!response) {
            res.status(500).json({
                message : "Kontak berhasil dihapus",
                data : null
            })
        }

        return res.status(404).json({
            message : "Kontak berhasil dihapus",
            data : null
        })

    } catch (error) {
        res.status(500).json({
            message : error,
            data: null 
        })
    }
}