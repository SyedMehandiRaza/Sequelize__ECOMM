import joi from 'joi'

export const addProductSchema = joi.object({
    name: joi.string().required(),
    price: joi.number().required(),
    description: joi.string().allow(""),
    category: joi.string().allow(""),
    stock: joi.number().integer().min(0)
})
