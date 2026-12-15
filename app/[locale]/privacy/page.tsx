import { legalRoute } from "@/components/legal/legal-route"

const route = legalRoute("privacy")

export default route.Page
export const generateMetadata = route.generateMetadata
export const generateStaticParams = route.generateStaticParams
