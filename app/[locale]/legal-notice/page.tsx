import { legalRoute } from "@/components/legal/legal-route"

const route = legalRoute("legalNotice")

export default route.Page
export const generateMetadata = route.generateMetadata
export const generateStaticParams = route.generateStaticParams
