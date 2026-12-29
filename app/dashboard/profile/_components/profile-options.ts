import { BANGLADESH_DISTRICTS } from "@/lib/data/bangladesh-districts"

export const profileDistricts = BANGLADESH_DISTRICTS.map((district) => ({
  value: district.value,
  labelEn: district.labelEn,
  labelBn: district.labelBn,
}))

export { profileDistricts as default }