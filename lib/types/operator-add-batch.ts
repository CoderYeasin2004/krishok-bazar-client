export type AddBatchFormData = {
  crop: string
  title: string
  description: string
  district: string
  harvestDate: string
  totalKg: string
  pricePerKg: string
  minOrderKg: string
  deliveryCharge: string
  imageUrl: string
}

export type AddBatchFormField = keyof AddBatchFormData